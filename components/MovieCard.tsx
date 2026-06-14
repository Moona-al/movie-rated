"use client";

import React from "react";
import Link from "next/link";
import { Star, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { Movie } from "@/types";
import { getTMDBImageUrl } from "@/services/tmdb";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const imageUrl = getTMDBImageUrl(movie.poster_path);
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : "N/A";
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/50 bg-white/70 backdrop-blur-md shadow-sm dark:border-slate-800/50 dark:bg-slate-900/60 transition-all duration-300 hover:border-blue-500/50 hover:shadow-md"
    >
      {/* Poster Image Container */}
      <Link href={`/movie/${movie.id}`} className="relative block aspect-[2/3] overflow-hidden bg-slate-100 dark:bg-slate-950">
        {/* Rating Badge */}
        <div className="absolute left-3 top-3 z-10 flex items-center gap-1 rounded-full bg-slate-950/75 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          <Star className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
          <span>{rating}</span>
        </div>

        {/* Poster Image */}
        <img
          src={imageUrl}
          alt={movie.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Backdrop Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-4">
          <p className="text-xs font-medium text-blue-400 uppercase tracking-wider mb-1">View Details</p>
          <h4 className="text-white font-bold text-sm leading-snug line-clamp-2">{movie.title}</h4>
        </div>
      </Link>

      {/* Info Container */}
      <div className="flex flex-col p-4 flex-grow">
        <Link href={`/movie/${movie.id}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
          <h3 className="text-heading text-sm font-bold leading-snug text-slate-800 dark:text-slate-100 line-clamp-1">
            {movie.title}
          </h3>
        </Link>
        
        {/* Meta (Year / Genre) */}
        <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {releaseYear}
          </span>
          <Link
            href={`/article/review-${movie.id}`}
            className="font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 hover:underline"
          >
            Read Review
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
