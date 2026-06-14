"use client";

import React, { useState } from "react";
import { Film, Users, Search as SearchIcon, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Movie, Actor } from "@/types";
import MovieCard from "./MovieCard";
import ActorCard from "./ActorCard";

interface SearchResultsProps {
  query: string;
  movies: Movie[];
  actors: Actor[];
}

type TabType = "all" | "movies" | "actors";

export default function SearchResults({ query, movies, actors }: SearchResultsProps) {
  const [activeTab, setActiveTab] = useState<TabType>("all");

  const totalResults = movies.length + actors.length;

  if (totalResults === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl bg-white/30 dark:bg-slate-900/10">
        <SearchIcon className="h-10 w-10 text-slate-350 dark:text-slate-600 mb-3" />
        <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">No Matches Found</p>
        <p className="text-xs text-slate-400 mt-1 max-w-sm leading-normal">
          We couldn't find any movies or actors matching "{query}". Double check your spelling or search another keyword.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Tabs list */}
      <div className="flex gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
        <button
          onClick={() => setActiveTab("all")}
          className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all uppercase tracking-wider flex items-center gap-1.5 ${
            activeTab === "all"
              ? "text-white bg-blue-600 shadow-md shadow-blue-500/20"
              : "text-slate-600 border border-slate-200 bg-white/70 dark:text-slate-400 dark:border-slate-800 dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-850"
          }`}
        >
          <Layers className="h-3.5 w-3.5" />
          All ({totalResults})
        </button>
        <button
          onClick={() => setActiveTab("movies")}
          className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all uppercase tracking-wider flex items-center gap-1.5 ${
            activeTab === "movies"
              ? "text-white bg-blue-600 shadow-md shadow-blue-500/20"
              : "text-slate-600 border border-slate-200 bg-white/70 dark:text-slate-400 dark:border-slate-800 dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-850"
          }`}
        >
          <Film className="h-3.5 w-3.5" />
          Movies ({movies.length})
        </button>
        <button
          onClick={() => setActiveTab("actors")}
          className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all uppercase tracking-wider flex items-center gap-1.5 ${
            activeTab === "actors"
              ? "text-white bg-blue-600 shadow-md shadow-blue-500/20"
              : "text-slate-600 border border-slate-200 bg-white/70 dark:text-slate-400 dark:border-slate-800 dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-850"
          }`}
        >
          <Users className="h-3.5 w-3.5" />
          Actors ({actors.length})
        </button>
      </div>

      {/* Dynamic Results Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === "all" && (
            <div className="space-y-12">
              {/* Movies section */}
              {movies.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-heading text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                    <Film className="h-4 w-4 text-blue-500" />
                    Matching Movies
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                    {movies.slice(0, 4).map((movie) => (
                      <MovieCard key={movie.id} movie={movie} />
                    ))}
                  </div>
                  {movies.length > 4 && (
                    <button
                      onClick={() => setActiveTab("movies")}
                      className="text-xs font-bold text-blue-600 hover:text-blue-750 dark:text-blue-400 dark:hover:text-blue-300 flex items-center gap-0.5"
                    >
                      View all matching movies ({movies.length}) &rarr;
                    </button>
                  )}
                </div>
              )}

              {/* Actors section */}
              {actors.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-heading text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                    <Users className="h-4 w-4 text-blue-500" />
                    Matching Actors
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
                    {actors.slice(0, 5).map((actor) => (
                      <ActorCard key={actor.id} actor={actor} />
                    ))}
                  </div>
                  {actors.length > 5 && (
                    <button
                      onClick={() => setActiveTab("actors")}
                      className="text-xs font-bold text-blue-600 hover:text-blue-750 dark:text-blue-400 dark:hover:text-blue-300 flex items-center gap-0.5"
                    >
                      View all matching actors ({actors.length}) &rarr;
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === "movies" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          )}

          {activeTab === "actors" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
              {actors.map((actor) => (
                <ActorCard key={actor.id} actor={actor} />
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
