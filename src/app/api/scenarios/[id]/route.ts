import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });

  // Service-role client bypasses RLS (authenticated users no longer have
  // DELETE on scenarios), so the user_id filter is what enforces ownership.
  const admin = createAdminClient();
  const { error } = await admin.from("scenarios").delete().eq("id", id).eq("user_id", user.id);

  if (error) {
    console.error("DELETE /api/scenarios/[id] failed", error);
    return NextResponse.json({ error: "Could not delete scenario" }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
