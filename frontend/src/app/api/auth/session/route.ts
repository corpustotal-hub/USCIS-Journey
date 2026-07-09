import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { SESSION_COOKIE } from "@/lib/auth";

export async function GET() {
  const session = cookies().get(SESSION_COOKIE)?.value;
  return NextResponse.json({ authenticated: Boolean(session) });
}
