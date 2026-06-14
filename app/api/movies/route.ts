import { NextRequest, NextResponse } from "next/server";
import { getPopularMovies } from "@/services/tmdb";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");

  try {
    const movies = await getPopularMovies(page);
    return NextResponse.json(movies);
  } catch (error) {
    console.error("API Movies Route Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch movies" },
      { status: 500 }
    );
  }
}
