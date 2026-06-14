"use client";

import React, { useState, useEffect, useRef } from "react";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { Movie } from "@/types";
import MovieCard from "./MovieCard";

interface MovieListInfiniteProps {
  initialMovies: Movie[];
}

export default function MovieListInfinite({ initialMovies }: MovieListInfiniteProps) {
  const [movies, setMovies] = useState<Movie[]>(initialMovies);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      async (entries) => {
        const first = entries[0];
        if (first.isIntersecting && hasMore && !loading) {
          setLoading(true);
          const nextPage = page + 1;
          
          try {
            const res = await fetch(`/api/movies?page=${nextPage}`);
            if (res.ok) {
              const newMovies = await res.json();
              if (newMovies && newMovies.length > 0) {
                setMovies((prev) => {
                  // Prevent duplicate key conflicts
                  const existingIds = new Set(prev.map((m) => m.id));
                  const filtered = newMovies.filter((m: Movie) => !existingIds.has(m.id));
                  return [...prev, ...filtered];
                });
                setPage(nextPage);
              } else {
                setHasMore(false);
              }
            } else {
              setHasMore(false);
            }
          } catch (e) {
            console.error("Failed to load more movies:", e);
            setHasMore(false);
          } finally {
            setLoading(false);
          }
        }
      },
      { threshold: 0.1 }
    );

    const currentLoader = loaderRef.current;
    if (currentLoader) {
      observer.observe(currentLoader);
    }

    return () => {
      if (currentLoader) {
        observer.unobserve(currentLoader);
      }
    };
  }, [page, hasMore, loading]);

  return (
    <div className="space-y-12">
      {/* Movies Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {movies.map((movie, idx) => (
          <motion.div
            key={`${movie.id}-${idx}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: Math.min((idx % 8) * 0.05, 0.4) }}
          >
            <MovieCard movie={movie} />
          </motion.div>
        ))}
      </div>

      {/* Loading Trigger */}
      {hasMore && (
        <div ref={loaderRef} className="flex justify-center items-center py-10">
          <Loader2 className="h-7 w-7 text-blue-600 dark:text-blue-400 animate-spin" />
        </div>
      )}

      {!hasMore && (
        <div className="text-center py-10 text-xs text-slate-400 font-semibold tracking-wider uppercase">
          You've reached the end of the catalog
        </div>
      )}
    </div>
  );
}
