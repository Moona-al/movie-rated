import { NextRequest, NextResponse } from "next/server";
import { isTMDBConnected } from "@/services/tmdb";

// Force dynamic since it accesses cookies/headers at request time
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const connected = await isTMDBConnected();
    return NextResponse.json({ connected });
  } catch (error) {
    console.error("Status check failed:", error);
    return NextResponse.json({ connected: false });
  }
}
export async function POST(request: NextRequest) {
  try {
    const { apiKey } = await request.json();
    
    // Save in cookie (accessible on server and client)
    const response = NextResponse.json({ success: true });
    
    if (apiKey) {
      response.cookies.set("tmdb_api_key", apiKey, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365, // 1 year
        sameSite: "lax",
      });
    } else {
      response.cookies.delete("tmdb_api_key");
    }
    
    return response;
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}
