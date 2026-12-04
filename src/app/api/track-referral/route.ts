import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

// Fire-and-forget visit logging, scoped to referrer tracking (not general
// analytics) — lets us see AI-assistant referral traffic (ChatGPT,
// Perplexity, Gemini, Copilot, Claude) without a third-party analytics
// account. Only stores a referrer domain, landing path, and user agent;
// no cookies, no IP, no cross-session identifiers.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const landingPath = typeof body?.landingPath === "string" ? body.landingPath.slice(0, 200) : null;
  if (!landingPath) return NextResponse.json({ ok: false }, { status: 400 });

  let referrerDomain: string | null = null;
  if (typeof body?.referrer === "string" && body.referrer) {
    try {
      referrerDomain = new URL(body.referrer).hostname;
    } catch {
      // not a valid URL (e.g. "android-app://..."); skip rather than error
    }
  }

  const supabase = createAdminClient();
  const { error } = await supabase.from("ai_referrals").insert({
    referrer_domain: referrerDomain,
    landing_path: landingPath,
    user_agent: request.headers.get("user-agent")?.slice(0, 300) ?? null,
  });

  if (error) return NextResponse.json({ ok: false }, { status: 500 });
  return NextResponse.json({ ok: true });
}
