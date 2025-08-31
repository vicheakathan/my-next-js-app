import { NextRequest, NextResponse } from "next/server"
import { createSession } from "@/lib/session";
import { cookies } from "next/headers";

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json()
    const api_url = process.env.API_URL;

    const res = await fetch(api_url + "/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      const error = await res.json()
      return NextResponse.json(error, { status: res.status })
    }

    const { accessToken } = await res.json()

    await createSession(accessToken);

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Login API error:", error)
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 })
  }
}