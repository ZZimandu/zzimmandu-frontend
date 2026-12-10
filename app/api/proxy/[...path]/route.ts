import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import axios from "axios";

const backend = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
  validateStatus: () => true, // handle status codes manually instead of throwing
});

async function handler(
  req: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  const search = new URL(req.url).search;
  const url = `/${path.join("/")}${search}`;
  const data =
    req.method === "GET" ? undefined : Buffer.from(await req.arrayBuffer());

  const jar = await cookies();
  const sessionId = jar.get("session_id")?.value;

  try {
    const res = await backend.request({
      url,
      method: req.method,
      data,
      responseType: "arraybuffer",
      headers: {
        "Content-Type": req.headers.get("content-type") ?? "application/json",
        ...(sessionId && { Cookie: `JSESSIONID=${sessionId}` }),
      },
    });

    return new NextResponse(res.data, {
      status: res.status,
      headers: {
        "Content-Type": String(
          res.headers["content-type"] ?? "application/json",
        ),
      },
    });
  } catch {
    return NextResponse.json({ error: "Backend unavailable" }, { status: 502 });
  }
}

export { handler as GET, handler as POST, handler as PUT, handler as DELETE };
