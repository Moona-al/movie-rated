import { NextRequest, NextResponse } from "next/server";
import { searchAll } from "@/services/tmdb";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") || "";

  if (!query.trim()) {
    return NextResponse.json({ movies: [], actors: [] });
  }

  try {
    const results = await searchAll(query);
    return NextResponse.json(results);
  } catch (error) {
    console.error("API Search Route Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch search results" },
      { status: 500 }
    );
  }
}
