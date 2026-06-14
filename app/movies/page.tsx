import React from "react";
import { Metadata } from "next";
import { Film } from "lucide-react";
import MovieListInfinite from "@/components/MovieListInfinite";
import { getPopularMovies } from "@/services/tmdb";

export const metadata: Metadata = {
  title: "Explore Movies",
  description: "Browse the full collection of trending, top-rated, and popular movies on PeaceVerse.",
};

export const revalidate = 1800; // Cache page for 30 minutes

export default async function MoviesPage() {
  // Fetch initial page 1 of movies
  const initialMovies = await getPopularMovies(1);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="border-b border-slate-100 pb-5 dark:border-slate-800/60">
        <h1 className="text-heading text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
          <Film className="h-7 w-7 text-blue-600 dark:text-blue-400" />
          Catalog Explorer
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-500 mt-1.5">
          Browse through popular and trending releases in our comprehensive cinematic database.
        </p>
      </div>

      {/* Infinite Scroll Listing Component */}
      <MovieListInfinite initialMovies={initialMovies} />
    </div>
  );
}
