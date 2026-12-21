import { timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { resend, RESEND_FROM_EMAIL } from "@/lib/resend";
import { SITE_URL } from "@/lib/site";

const QUARTER_DAYS = 90;

// Constant-time comparison so the secret can't be recovered via response timing.
function isAuthorized(authHeader: string | null, secret: string): boolean {
  if (!authHeader) return false;
  const expected = Buffer.from(`Bearer ${secret}`);
  const actual = Buffer.from(authHeader);
  if (actual.length !== expected.length) return false;
  return timingSafeEqual(actual, expected);
}

// Vercel Cron calls this on a schedule (see vercel.json). Protected by CRON_SECRET
// so the endpoint can't be triggered by anyone who finds the URL.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    // Fail closed: without this check an unset secret would accept "Bearer undefined".
    console.error("CRON_SECRET is not set; refusing to run net-worth-reminder");
    return NextResponse.json({ error: "Server misconfigured" }, { status: 500 });
  }
  if (!isAuthorized(request.headers.get("authorization"), secret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = createAdminClient();
  const cutoff = new Date(Date.now() - QUARTER_DAYS * 24 * 60 * 60 * 1000).toISOString();

  const { data: premiumUsers, error } = await admin
    .from("subscription_status")
    .select("user_id")
    .in("status", ["active", "trialing"]);

  if (error) {
    console.error("net-worth-reminder: loading premium users failed", error);
    return NextResponse.json({ error: "Could not load users" }, { status: 500 });
  }

  let sent = 0;
  let failed = 0;
  for (const row of premiumUsers ?? []) {
    const { data: scenarios } = await admin
      .from("scenarios")
      .select("id")
      .eq("user_id", row.user_id)
      .limit(1);
    if (!scenarios?.length) continue;

    const { data: recentCheckin } = await admin
      .from("net_worth_checkins")
      .select("created_at")
      .eq("user_id", row.user_id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    const isDue = !recentCheckin || recentCheckin.created_at < cutoff;
    if (!isDue) continue;

    const { data: userData } = await admin.auth.admin.getUserById(row.user_id);
    const email = userData?.user?.email;
    if (!email) continue;

    // One failed send (bad address, Resend outage, rate limit) must not abort
    // the whole run for everyone after this user.
    try {
      const { error: sendError } = await resend.emails.send({
        from: RESEND_FROM_EMAIL,
        to: email,
        subject: "Time for your quarterly net worth check-in",
        html: `
          <p>Hi,</p>
          <p>It's been a while since you logged your invested balance on Coast. A quick check-in keeps your actual-vs-projected chart accurate and helps you spot early if you're off track.</p>
          <p><a href="${SITE_URL}/dashboard">Log your net worth now</a></p>
          <p>— Coast</p>
        `,
      });
      if (sendError) {
        console.error(`net-worth-reminder: send failed for user ${row.user_id}`, sendError);
        failed++;
        continue;
      }
      sent++;
    } catch (err) {
      console.error(`net-worth-reminder: send threw for user ${row.user_id}`, err);
      failed++;
    }
  }

  return NextResponse.json({ sent, failed });
}
