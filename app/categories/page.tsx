import React from "react";
import { Metadata } from "next";
import { Grid } from "lucide-react";
import CategoryExplorer from "@/components/CategoryExplorer";
import { getMoviesByGenre } from "@/services/tmdb";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse movies by genres including Action, Sci-Fi, Horror, Thriller, and Drama on PeaceVerse.",
};

export const revalidate = 1800; // Cache for 30 minutes

export default async function CategoriesPage() {
  // Pre-fetch Action (ID: 28) page 1 movies for fast initial load
  const initialMovies = await getMoviesByGenre(28, 1);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="border-b border-slate-100 pb-5 dark:border-slate-800/60">
        <h1 className="text-heading text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
          <Grid className="h-7 w-7 text-blue-600 dark:text-blue-400" />
          Genre Explorer
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-500 mt-1.5">
          Select a category to filter our database and find tailored recommendations.
        </p>
      </div>

      {/* Categories Tabs & Lists Explorer */}
      <CategoryExplorer initialMovies={initialMovies} />
    </div>
  );
}
