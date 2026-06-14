"use client";

import React, { useState, useEffect, useRef } from "react";
import { Loader2, Film } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Movie, Genre } from "@/types";
import MovieCard from "./MovieCard";

const CATEGORIES: Genre[] = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 53, name: "Thriller" },
  { id: 27, name: "Horror" },
  { id: 18, name: "Drama" },
  { id: 878, name: "Sci-Fi" },
  { id: 10749, name: "Romance" },
  { id: 16, name: "Animation" },
];

interface CategoryExplorerProps {
  initialMovies: Movie[];
}

export default function CategoryExplorer({ initialMovies }: CategoryExplorerProps) {
  const [activeGenreId, setActiveGenreId] = useState(CATEGORIES[0].id);
  const [movies, setMovies] = useState<Movie[]>(initialMovies);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Fetch movies when active genre tab changes
  useEffect(() => {
    // Skip initial fetch for default category
    if (activeGenreId === CATEGORIES[0].id && page === 1 && movies.length > 0) return;

    const fetchGenreMovies = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/categories?genreId=${activeGenreId}&page=1`);
        if (res.ok) {
          const data = await res.json();
          setMovies(data || []);
          setPage(1);
          setHasMore(data?.length >= 8); // Assuming 8 or more items means there's more pages
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchGenreMovies();
  }, [activeGenreId]);

  // Load more function
  const loadMore = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    const nextPage = page + 1;
    try {
      const res = await fetch(`/api/categories?genreId=${activeGenreId}&page=${nextPage}`);
      if (res.ok) {
        const data = await res.json();
        if (data && data.length > 0) {
          setMovies((prev) => {
            const existingIds = new Set(prev.map((m) => m.id));
            const filtered = data.filter((m: Movie) => !existingIds.has(m.id));
            return [...prev, ...filtered];
          });
          setPage(nextPage);
          setHasMore(data.length >= 8);
        } else {
          setHasMore(false);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Category Tabs Wrapper */}
      <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
        {CATEGORIES.map((category) => {
          const isActive = activeGenreId === category.id;
          return (
            <button
              key={category.id}
              onClick={() => {
                if (loading || loadingMore) return;
                setActiveGenreId(category.id);
              }}
              className={`relative rounded-full px-5 py-2.5 text-xs font-bold transition-all uppercase tracking-wider ${
                isActive
                  ? "text-white bg-blue-600 shadow-md shadow-blue-500/20"
                  : "text-slate-600 border border-slate-200 bg-white/70 dark:text-slate-400 dark:border-slate-800 dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-850"
              }`}
            >
              {category.name}
            </button>
          );
        })}
      </div>

      {/* Grid Content */}
      {loading ? (
        <div className="flex justify-center items-center py-32">
          <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
        </div>
      ) : (
        <div className="space-y-10">
          {movies.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl bg-white/30 dark:bg-slate-900/10">
              <Film className="h-10 w-10 text-slate-300 dark:text-slate-700 mb-3" />
              <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider">No Movies Found</p>
              <p className="text-xs text-slate-400 mt-1 max-w-xs leading-normal">
                There are no mock movies available under this category. Connect to live TMDB to see complete listings.
              </p>
            </div>
          ) : (
            <>
              <motion.div
                layout
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {movies.map((movie) => (
                    <motion.div
                      key={movie.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      <MovieCard movie={movie} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Load More Button */}
              {hasMore && (
                <div className="flex justify-center pt-4">
                  <button
                    onClick={loadMore}
                    disabled={loadingMore}
                    className="rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 px-8 py-3 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 disabled:opacity-50"
                  >
                    {loadingMore && <Loader2 className="h-4 w-4 animate-spin" />}
                    Load More Movies
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
