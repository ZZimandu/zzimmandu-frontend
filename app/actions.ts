"use server";
import axios from "axios";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Place } from "@/app/types";

export const loadPlaces = async () => {
  const sessionId = (await cookies()).get("session_id")?.value;
  if (!sessionId) redirect("/auth/login");

  try {
    const { data } = await axios.get<Place[]>(
      `${process.env.BACKEND_URL}/api/places`,
      { headers: { Cookie: `JSESSIONID=${sessionId}` } },
    );
    return data;
  } catch (err) {
    if (axios.isAxiosError(err) && err.response?.status === 401) {
      redirect("/auth/login");
    }
    throw err;
  }
};
