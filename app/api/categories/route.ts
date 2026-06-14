import { NextRequest, NextResponse } from "next/server";
import { getMoviesByGenre } from "@/services/tmdb";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const genreId = parseInt(searchParams.get("genreId") || "28");
  const page = parseInt(searchParams.get("page") || "1");

  try {
    const movies = await getMoviesByGenre(genreId, page);
    return NextResponse.json(movies);
  } catch (error) {
    console.error(`API Categories Route Error for genre ${genreId}:`, error);
    return NextResponse.json(
      { error: "Failed to fetch movies by category" },
      { status: 500 }
    );
  }
}
