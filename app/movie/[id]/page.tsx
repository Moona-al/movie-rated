import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Star, Clock, Calendar, DollarSign, Award, ArrowLeft, Play, ExternalLink } from "lucide-react";
import { getMovieDetails, getMovieCredits, getMovieVideos, getSimilarMovies, getTMDBImageUrl } from "@/services/tmdb";
import MovieCard from "@/components/MovieCard";

interface MovieDetailProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: MovieDetailProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const movie = await getMovieDetails(parseInt(id));
    const year = movie.release_date ? ` (${new Date(movie.release_date).getFullYear()})` : "";
    return {
      title: `${movie.title}${year}`,
      description: movie.overview,
      openGraph: {
        images: movie.backdrop_path ? [getTMDBImageUrl(movie.backdrop_path, "original")] : [],
      },
    };
  } catch (e) {
    return { title: "Movie Details" };
  }
}

// Helper: Format runtime (e.g. 152 -> 2h 32m)
function formatRuntime(minutes?: number): string {
  if (!minutes) return "N/A";
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
}

// Helper: Format financial numbers (e.g. 150000000 -> $150,000,000)
function formatCurrency(amount?: number): string {
  if (!amount) return "N/A";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default async function MovieDetailPage({ params }: MovieDetailProps) {
  const { id } = await params;
  const movieId = parseInt(id);

  // Concurrently fetch all necessary detail endpoints
  const [movie, credits, videos, similar] = await Promise.all([
    getMovieDetails(movieId),
    getMovieCredits(movieId),
    getMovieVideos(movieId),
    getSimilarMovies(movieId),
  ]);

  const backdropUrl = getTMDBImageUrl(movie.backdrop_path, "original");
  const posterUrl = getTMDBImageUrl(movie.poster_path, "w500");
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : "N/A";
  
  // Find Director
  const director = credits.crew.find((c) => c.job === "Director")?.name || "Unknown Director";
  // Find trailer
  const trailer = videos.find((v) => v.type === "Trailer" || v.type === "Teaser");

  return (
    <div className="flex flex-col w-full pb-16">
      {/* 1. Backdrop Spotlight Header */}
      <div className="relative w-full h-[350px] sm:h-[450px] md:h-[500px] bg-slate-950 overflow-hidden">
        <img
          src={backdropUrl}
          alt={movie.title}
          className="h-full w-full object-cover object-top opacity-50 dark:opacity-30"
        />
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-900/40 to-transparent dark:from-slate-950" />
        <div className="absolute inset-0 bg-slate-950/20" />
        
        {/* Back navigation button */}
        <div className="absolute top-6 left-4 sm:left-6 lg:left-8 z-10">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-full bg-black/60 px-4 py-2 text-xs font-bold text-white backdrop-blur-md hover:bg-black/80 transition-colors border border-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Spotlight
          </Link>
        </div>
      </div>

      {/* 2. Main Details Content Overlay Grid */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 -mt-24 sm:-mt-32 relative z-10 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Left: Movie Poster Card */}
          <div className="md:col-span-1 space-y-4">
            <div className="overflow-hidden rounded-2xl border border-slate-200/50 bg-white p-1.5 shadow-xl dark:border-slate-800/50 dark:bg-slate-900 transition-colors">
              <img
                src={posterUrl}
                alt={movie.title}
                className="w-full aspect-[2/3] object-cover rounded-xl"
              />
            </div>
            
            {/* Quick reviews link */}
            <Link
              href={`/article/review-${movie.id}`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 hover:shadow-lg transition-all"
            >
              Read Editorial Review
            </Link>
          </div>

          {/* Right: Detailed Metadata */}
          <div className="md:col-span-3 text-slate-800 dark:text-slate-200 space-y-6">
            <div className="space-y-3">
              {movie.tagline && (
                <p className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 tracking-wider uppercase">
                  {movie.tagline}
                </p>
              )}
              <h1 className="text-heading text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                {movie.title}
              </h1>
              <p className="text-sm font-medium text-slate-400 dark:text-slate-500">
                Directed by <span className="text-slate-800 dark:text-slate-200 font-bold">{director}</span>
              </p>
            </div>

            {/* Badges Info Row */}
            <div className="flex flex-wrap gap-4 text-xs font-semibold">
              <div className="flex items-center gap-1 bg-slate-100 rounded-full px-3.5 py-1.5 dark:bg-slate-800">
                <Calendar className="h-4 w-4 text-slate-400" />
                <span>{releaseYear}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-100 rounded-full px-3.5 py-1.5 text-amber-600 dark:bg-slate-800 dark:text-amber-400">
                <Star className="h-4 w-4 fill-amber-400 stroke-amber-400" />
                <span>{movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}/10 ({movie.vote_count})</span>
              </div>
              <div className="flex items-center gap-1 bg-slate-100 rounded-full px-3.5 py-1.5 dark:bg-slate-800">
                <Clock className="h-4 w-4 text-slate-400" />
                <span>{formatRuntime(movie.runtime)}</span>
              </div>
            </div>

            {/* Genres list */}
            <div className="flex flex-wrap gap-2">
              {movie.genres?.map((g) => (
                <span
                  key={g.id}
                  className="rounded-md border border-slate-200 px-3 py-1 text-xs font-bold text-slate-500 dark:border-slate-800 dark:text-slate-400"
                >
                  {g.name}
                </span>
              ))}
            </div>

            {/* Overview description */}
            <div className="space-y-3">
              <h3 className="text-heading text-lg font-bold text-slate-950 dark:text-white border-b border-slate-100 pb-2 dark:border-slate-800">
                Overview
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-350">
                {movie.overview}
              </p>
            </div>

            {/* Financial & Box Office Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 rounded-2xl border border-slate-200/50 bg-white/60 p-5 dark:border-slate-800/50 dark:bg-slate-900/40">
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Budget</p>
                <p className="text-sm font-extrabold text-slate-800 dark:text-slate-200">{formatCurrency(movie.budget)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Revenue</p>
                <p className="text-sm font-extrabold text-slate-800 dark:text-slate-200">{formatCurrency(movie.revenue)}</p>
              </div>
              <div className="space-y-1 col-span-2 sm:col-span-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Release Date</p>
                <p className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                  {movie.release_date ? new Date(movie.release_date).toLocaleDateString("en-US", { dateStyle: "medium" }) : "N/A"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Cast & Crew Members Slider */}
        <section className="space-y-6">
          <h2 className="text-heading text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white border-b border-slate-100 pb-3 dark:border-slate-800">
            Top Billed Cast
          </h2>
          {credits.cast.length === 0 ? (
            <p className="text-sm text-slate-400">Cast details not available.</p>
          ) : (
            <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-thin snap-x snap-mandatory">
              {credits.cast.slice(0, 10).map((member) => (
                <div key={member.id} className="w-32 sm:w-40 flex-shrink-0 snap-start space-y-3">
                  <div className="aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50">
                    {member.profile_path ? (
                      <img
                        src={getTMDBImageUrl(member.profile_path, "w500")}
                        alt={member.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-slate-300">
                        <Award className="h-10 w-10" />
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-xs text-slate-800 dark:text-slate-200 line-clamp-1">{member.name}</p>
                    <p className="text-[10px] text-slate-400 line-clamp-1">{member.character}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 4. YouTube Trailer Video Embed */}
        {trailer && (
          <section className="space-y-6">
            <h2 className="text-heading text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white border-b border-slate-100 pb-3 dark:border-slate-800">
              Official Trailer
            </h2>
            <div className="aspect-video w-full max-w-4xl mx-auto rounded-3xl overflow-hidden bg-slate-950 shadow-xl border border-slate-200/20">
              <iframe
                src={`https://www.youtube.com/embed/${trailer.key}?rel=0`}
                title={`${movie.title} Official Trailer`}
                allowFullScreen
                className="h-full w-full border-none"
              />
            </div>
          </section>
        )}

        {/* 5. Similar Movies Recommendations */}
        <section className="space-y-6">
          <h2 className="text-heading text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white border-b border-slate-100 pb-3 dark:border-slate-800">
            Similar Movies You Might Like
          </h2>
          {similar.length === 0 ? (
            <p className="text-sm text-slate-400">No similar movies recommended.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {similar.slice(0, 6).map((similarMovie) => (
                <MovieCard key={similarMovie.id} movie={similarMovie} />
              ))}
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
