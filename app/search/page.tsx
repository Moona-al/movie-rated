import React from "react";
import { Metadata } from "next";
import { Search } from "lucide-react";
import { searchAll } from "@/services/tmdb";
import SearchResults from "@/components/SearchResults";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const { q = "" } = await searchParams;
  return {
    title: q ? `Search: "${q}"` : "Search Cinema",
    description: `Search results for "${q}" on PeaceVerse movie database.`,
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = "" } = await searchParams;

  // Run search query
  const { movies, actors } = await searchAll(q);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      {/* Header Info */}
      <div className="border-b border-slate-100 pb-5 dark:border-slate-800/60">
        <h1 className="text-heading text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
          <Search className="h-7 w-7 text-blue-600 dark:text-blue-400" />
          {q ? `Search Results` : "Search PeaceVerse"}
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-500 mt-1.5 font-medium">
          {q
            ? `Showing matching movies and actors found for "${q}"`
            : "Use the search bar in the header to search our cinematic catalog."}
        </p>
      </div>

      {q ? (
        <SearchResults query={q} movies={movies} actors={actors} />
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center text-slate-400">
          <Search className="h-10 w-10 opacity-30 mb-2" />
          <p className="text-sm font-semibold uppercase tracking-wider">Empty Query</p>
          <p className="text-xs mt-1">Please enter a keyword in the navigation search bar to begin exploring.</p>
        </div>
      )}
    </div>
  );
}
