import React from "react";
import Link from "next/link";
import { ChevronRight, TrendingUp, Award, Users, BookOpen } from "lucide-react";
import HeroCarousel from "@/components/HeroCarousel";
import MovieCard from "@/components/MovieCard";
import ArticleCard from "@/components/ArticleCard";
import ActorCard from "@/components/ActorCard";
import { getTrendingMovies, getTopRatedMovies, getPopularActors } from "@/services/tmdb";
import { getArticles } from "@/services/articles";

export const revalidate = 3600; // Cache page for 1 hour

export default async function Home() {
  // Concurrently fetch all server-side data
  const [trendingMovies, topRatedMovies, popularActors, articles] = await Promise.all([
    getTrendingMovies(),
    getTopRatedMovies(),
    getPopularActors(1),
    getArticles(),
  ]);

  return (
    <div className="flex flex-col w-full pb-16">
      {/* 1. Hero Spotlight Section */}
      <section className="w-full">
        <HeroCarousel movies={trendingMovies} />
      </section>

      {/* Main Grid Sections */}
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
        
        {/* 2. Trending Movies Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800/60">
            <div>
              <h2 className="text-heading text-xl sm:text-2xl font-extrabold tracking-tight flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                Trending Movies
              </h2>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                The most watched films on PeaceVerse today
              </p>
            </div>
            <Link
              href="/movies"
              className="flex items-center text-xs font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
            >
              See All Movies
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {trendingMovies.slice(0, 8).map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>

        {/* 3. Latest Editorial Articles Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800/60">
            <div>
              <h2 className="text-heading text-xl sm:text-2xl font-extrabold tracking-tight flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                Latest Editorial Reviews
              </h2>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                Deep-dives, visual reviews, and analysis from our film critics
              </p>
            </div>
            <Link
              href="/articles"
              className="flex items-center text-xs font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
            >
              See All Reviews
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          {articles.length > 0 && (
            <div className="space-y-8">
              {/* Featured article takes full width */}
              <ArticleCard article={articles[0]} featured={true} />

              {/* Remaining grid of reviews */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.slice(1, 4).map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            </div>
          )}
        </section>

        {/* 4. Top Rated Movies Section (Horizontal Scroll) */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800/60">
            <div>
              <h2 className="text-heading text-xl sm:text-2xl font-extrabold tracking-tight flex items-center gap-2">
                <Award className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                Top Rated Cinema
              </h2>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                Highest-rated cinematic achievements in film history
              </p>
            </div>
          </div>
          
          <div className="flex w-full gap-6 overflow-x-auto pb-4 scrollbar-thin snap-x snap-mandatory">
            {topRatedMovies.slice(0, 10).map((movie) => (
              <div key={movie.id} className="w-44 sm:w-52 flex-shrink-0 snap-start">
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        </section>

        {/* 5. Popular Actors Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800/60">
            <div>
              <h2 className="text-heading text-xl sm:text-2xl font-extrabold tracking-tight flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                Popular Actors
              </h2>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                Trending directors and cast members around the world
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {popularActors.slice(0, 5).map((actor) => (
              <ActorCard key={actor.id} actor={actor} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
