import axios from "axios";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const sessionId = (await cookies()).get("session_id")?.value;

  if (sessionId) {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/logout`,
        null,
        {
          headers: { Cookie: `JSESSIONID=${sessionId}` },
        },
      );
    } catch (err) {
      console.error("Backend logout failed", err);
    }
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.delete({ name: "session_id", path: "/" });
  return res;
}
