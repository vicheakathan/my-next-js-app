import { NextResponse } from "next/server";
import { destroySession } from "@/lib/session";

export async function POST() {
    try {
        await destroySession();
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Logout API error:", error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}