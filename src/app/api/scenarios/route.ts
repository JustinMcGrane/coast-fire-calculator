import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getIsPremium } from "@/lib/subscription";
import { CalculatorType } from "@/lib/types";

const FREE_SCENARIO_LIMIT = 1;
const CALCULATOR_TYPES: CalculatorType[] = ["coast", "fire", "longevity", "barista"];
// Saved inputs are a handful of numbers; anything this large is not a real scenario.
const MAX_INPUTS_BYTES = 20 * 1024;

export async function GET(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });

  const type = new URL(request.url).searchParams.get("type");
  let query = supabase.from("scenarios").select("*").order("created_at", { ascending: false });
  if (type && CALCULATOR_TYPES.includes(type as CalculatorType)) {
    query = query.eq("calculator_type", type);
  }
  const { data, error } = await query;

  if (error) {
    console.error("GET /api/scenarios failed", error);
    return NextResponse.json({ error: "Could not load scenarios" }, { status: 500 });
  }
  return NextResponse.json({ scenarios: data });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const { name, inputs, headlineValue, calculatorType } = body ?? {};
  if (!name || typeof name !== "string" || !inputs || typeof inputs !== "object") {
    return NextResponse.json({ error: "Missing name or inputs" }, { status: 400 });
  }
  if (!CALCULATOR_TYPES.includes(calculatorType)) {
    return NextResponse.json({ error: "Invalid or missing calculatorType" }, { status: 400 });
  }
  if (JSON.stringify(inputs).length > MAX_INPUTS_BYTES) {
    return NextResponse.json({ error: "Scenario inputs are too large" }, { status: 413 });
  }
  if (headlineValue != null && (typeof headlineValue !== "number" || !Number.isFinite(headlineValue))) {
    return NextResponse.json({ error: "Invalid headlineValue" }, { status: 400 });
  }

  // Writes go through the service-role client: authenticated users no longer
  // have INSERT/UPDATE/DELETE on scenarios (see migration 0004), so this route
  // is the only way to create one and the free-tier limit below can't be
  // bypassed by calling Supabase REST directly. user_id is always set from the
  // verified session, never from the request body.
  const admin = createAdminClient();

  // Server-side gate: free accounts may save exactly one scenario. This check
  // must live here (not just client UI) since it decides what gets written.
  const isPremium = await getIsPremium(user.id);
  if (!isPremium) {
    const { count, error: countError } = await admin
      .from("scenarios")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id);
    if (countError) {
      console.error("POST /api/scenarios count failed", countError);
      return NextResponse.json({ error: "Could not save scenario" }, { status: 500 });
    }
    if ((count ?? 0) >= FREE_SCENARIO_LIMIT) {
      return NextResponse.json(
        {
          error:
            "Free plan is limited to 1 saved scenario. Delete your saved scenario or upgrade to Premium for unlimited scenarios.",
          code: "SCENARIO_LIMIT_REACHED",
        },
        { status: 403 }
      );
    }
  }

  const { data, error } = await admin
    .from("scenarios")
    .insert({
      user_id: user.id,
      name: name.slice(0, 60),
      calculator_type: calculatorType,
      inputs,
      headline_value: headlineValue ?? null,
    })
    .select()
    .single();

  if (error) {
    console.error("POST /api/scenarios insert failed", error);
    return NextResponse.json({ error: "Could not save scenario" }, { status: 500 });
  }
  return NextResponse.json({ scenario: data }, { status: 201 });
}
