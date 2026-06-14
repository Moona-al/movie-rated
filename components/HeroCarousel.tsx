"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Star, Calendar, ArrowRight, Play, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Movie } from "@/types";
import { getTMDBImageUrl } from "@/services/tmdb";

interface HeroCarouselProps {
  movies: Movie[];
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: {
      x: { type: "spring" as const, stiffness: 300, damping: 30 },
      opacity: { duration: 0.3 },
    },
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
    transition: {
      x: { type: "spring" as const, stiffness: 300, damping: 30 },
      opacity: { duration: 0.3 },
    },
  }),
};

export default function HeroCarousel({ movies }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const featured = movies.slice(0, 5); // Take top 5 for hero carousel

  useEffect(() => {
    if (featured.length <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % featured.length);
    }, 8000); // Rotate every 8 seconds

    return () => clearInterval(timer);
  }, [featured.length]);

  if (featured.length === 0) return null;

  const currentMovie = featured[currentIndex];
  const backdropUrl = getTMDBImageUrl(currentMovie.backdrop_path, "original");
  const releaseYear = currentMovie.release_date ? new Date(currentMovie.release_date).getFullYear() : "N/A";
  const rating = currentMovie.vote_average ? currentMovie.vote_average.toFixed(1) : "N/A";

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % featured.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + featured.length) % featured.length);
  };

  return (
    <div className="relative w-full aspect-[21/9] min-h-[480px] sm:min-h-[550px] lg:min-h-[600px] overflow-hidden bg-slate-950">
      {/* Background Image Slide with cross-fade */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 h-full w-full"
        >
          <img
            src={backdropUrl}
            alt={currentMovie.title}
            className="h-full w-full object-cover object-top opacity-60 dark:opacity-40"
          />
        </motion.div>
      </AnimatePresence>

      {/* Modern Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent dark:from-slate-950" />

      {/* Main Content Info */}
      <div className="absolute inset-0 flex items-center">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-white">
            {/* Tagline or Genre */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap items-center gap-3 text-xs font-semibold text-blue-400 uppercase tracking-widest"
            >
              <span>Featured Spotlight</span>
              <span className="h-1 w-1 rounded-full bg-slate-500" />
              <span>Trending Movie</span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-heading mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight"
            >
              {currentMovie.title}
            </motion.h1>

            {/* Year / Rating Badges */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-4 flex flex-wrap items-center gap-4 text-sm font-medium text-slate-300"
            >
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {releaseYear}
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm rounded-full px-2.5 py-0.5 text-xs text-amber-400 font-bold border border-white/5">
                <Star className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
                {rating}
              </span>
            </motion.div>

            {/* Overview */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-6 text-sm sm:text-base leading-relaxed text-slate-300 line-clamp-3"
            >
              {currentMovie.overview}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link
                href={`/article/review-${currentMovie.id}`}
                className="flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 hover:shadow-blue-500/30 transition-all"
              >
                Read Review Article
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/movie/${currentMovie.id}`}
                className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm hover:bg-white/20 transition-all"
              >
                <Play className="h-4 w-4 fill-white stroke-none" />
                View Details
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="absolute bottom-6 right-4 sm:right-6 lg:right-8 z-10 flex gap-2">
        <button
          onClick={handlePrev}
          className="rounded-full border border-white/20 bg-black/40 p-2 text-white hover:bg-black/60 transition-colors"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={handleNext}
          className="rounded-full border border-white/20 bg-black/40 p-2 text-white hover:bg-black/60 transition-colors"
          aria-label="Next Slide"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {featured.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setDirection(idx > currentIndex ? 1 : -1);
              setCurrentIndex(idx);
            }}
            className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? "w-6 bg-blue-500" : "w-1.5 bg-white/40"}`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
