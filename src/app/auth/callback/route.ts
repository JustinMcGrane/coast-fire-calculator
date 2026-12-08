import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Only a plain same-site path is allowed — no protocol-relative ("//host"),
// no "@" (which turns the trusted origin into URL userinfo and the
// attacker's host into the real target: "https://real.com@evil.com" redirects
// to evil.com), no scheme.
function isSafeRedirectPath(path: string): boolean {
  return /^\/(?!\/)[^\s@]*$/.test(path);
}

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const requestedNext = searchParams.get("next");
  const next = requestedNext && isSafeRedirectPath(requestedNext) ? requestedNext : "/dashboard";

  if (code) {
    const supabase = await createClient();
    await supabase.auth.exchangeCodeForSession(code);
  }

  return NextResponse.redirect(`${origin}${next}`);
}
