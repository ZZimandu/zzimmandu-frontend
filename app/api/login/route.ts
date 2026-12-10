import axios from "axios";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const backendRes = await axios.post(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/login`,
    body,
    { validateStatus: () => true },
  );

  if (backendRes.status < 200 || backendRes.status >= 300) {
    return NextResponse.json(backendRes.data, { status: backendRes.status });
  }

  const setCookies: string[] = backendRes.headers["set-cookie"] ?? [];
  const sessionId = setCookies
    .map((c) => c.match(/JSESSIONID=([^;]+)/)?.[1])
    .find(Boolean);

  if (!sessionId) {
    return NextResponse.json({ error: "No session returned" }, { status: 500 });
  }

  const res = NextResponse.json({ user: backendRes.data });
  res.cookies.set("session_id", sessionId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
  return res;
}
