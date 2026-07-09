import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  if (!body?.email || !body?.password || !body?.fullName) {
    return NextResponse.json({ message: "Full name, email and password are required." }, { status: 400 });
  }

  const response = NextResponse.json({ ok: true, user: { name: body.fullName, email: body.email } });
  response.cookies.set(SESSION_COOKIE, crypto.randomUUID(), {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
    maxAge: 60 * 60 * 24,
  });
  return response;
}
