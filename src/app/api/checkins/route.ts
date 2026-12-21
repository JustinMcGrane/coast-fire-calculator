import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getIsPremium } from "@/lib/subscription";

export async function GET(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const scenarioId = searchParams.get("scenarioId");

  let query = supabase
    .from("net_worth_checkins")
    .select("*")
    .order("checkin_date", { ascending: true });
  if (scenarioId) query = query.eq("scenario_id", scenarioId);

  const { data, error } = await query;
  if (error) {
    console.error("GET /api/checkins failed", error);
    return NextResponse.json({ error: "Could not load check-ins" }, { status: 500 });
  }
  return NextResponse.json({ checkins: data });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });

  // Net worth check-ins are a premium feature — gate server-side, not just in the UI.
  const isPremium = await getIsPremium(user.id);
  if (!isPremium) {
    return NextResponse.json(
      { error: "Net worth check-ins require Premium.", code: "PREMIUM_REQUIRED" },
      { status: 403 }
    );
  }

  const body = await request.json();
  const { scenarioId, balance, checkinDate } = body ?? {};
  if (!scenarioId || typeof balance !== "number") {
    return NextResponse.json({ error: "Missing scenarioId or balance" }, { status: 400 });
  }

  // Writes go through the service-role client: authenticated users no longer
  // have INSERT on net_worth_checkins (see migration 0004), so the premium
  // gate above can't be bypassed via Supabase REST. Because this client
  // bypasses RLS, ownership of scenario_id is verified explicitly here and
  // user_id always comes from the verified session.
  const admin = createAdminClient();

  const { data: scenario, error: scenarioError } = await admin
    .from("scenarios")
    .select("id")
    .eq("id", scenarioId)
    .eq("user_id", user.id)
    .maybeSingle();
  if (scenarioError) {
    console.error("POST /api/checkins scenario lookup failed", scenarioError);
    return NextResponse.json({ error: "Could not save check-in" }, { status: 500 });
  }
  if (!scenario) {
    return NextResponse.json({ error: "Scenario not found" }, { status: 404 });
  }

  const { data, error } = await admin
    .from("net_worth_checkins")
    .insert({
      user_id: user.id,
      scenario_id: scenarioId,
      balance,
      checkin_date: checkinDate || new Date().toISOString().slice(0, 10),
    })
    .select()
    .single();

  if (error) {
    console.error("POST /api/checkins insert failed", error);
    return NextResponse.json({ error: "Could not save check-in" }, { status: 500 });
  }
  return NextResponse.json({ checkin: data }, { status: 201 });
}
