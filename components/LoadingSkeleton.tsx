import React from "react";

export function MovieCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/50 bg-white/70 dark:border-slate-800/50 dark:bg-slate-900/60 shadow-sm animate-pulse">
      {/* Poster placeholder */}
      <div className="aspect-[2/3] w-full bg-slate-200 dark:bg-slate-800" />
      {/* Info placeholder */}
      <div className="p-4 space-y-3">
        <div className="h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="flex justify-between">
          <div className="h-3 w-1/4 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-3 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    </div>
  );
}

export function ActorCardSkeleton() {
  return (
    <div className="flex flex-col items-center text-center p-4 rounded-2xl border border-slate-200/50 bg-white/70 dark:border-slate-800/50 dark:bg-slate-900/60 shadow-sm animate-pulse space-y-3">
      {/* Portrait placeholder */}
      <div className="h-28 w-28 rounded-full bg-slate-200 dark:bg-slate-800" />
      {/* Name and title */}
      <div className="h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="h-3 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
      {/* Sub tags placeholder */}
      <div className="w-full border-t border-slate-100 pt-3 dark:border-slate-800 flex justify-center gap-1.5">
        <div className="h-4 w-1/3 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="h-4 w-1/3 rounded-full bg-slate-200 dark:bg-slate-800" />
      </div>
    </div>
  );
}

export function ArticleCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/50 bg-white/70 dark:border-slate-800/50 dark:bg-slate-900/60 shadow-sm animate-pulse">
      {/* Cover placeholder */}
      <div className="aspect-[16/10] w-full bg-slate-200 dark:bg-slate-800" />
      {/* Info placeholder */}
      <div className="p-5 space-y-4 flex-grow">
        <div className="flex gap-4">
          <div className="h-3 w-1/4 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-3 w-1/4 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="h-5 w-11/12 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-3.5 w-full rounded bg-slate-200 dark:bg-slate-800" />
        {/* Footer */}
        <div className="border-t border-slate-100 pt-4 dark:border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-full bg-slate-200 dark:bg-slate-800" />
            <div className="h-3 w-16 rounded bg-slate-200 dark:bg-slate-800" />
          </div>
          <div className="h-3.5 w-12 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="w-full aspect-[21/9] min-h-[480px] sm:min-h-[550px] lg:min-h-[600px] bg-slate-950/20 dark:bg-slate-950/60 animate-pulse flex items-center">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="h-4 w-32 rounded bg-slate-200 dark:bg-slate-855" />
        <div className="h-12 w-1/2 rounded bg-slate-200 dark:bg-slate-855" />
        <div className="h-4 w-40 rounded bg-slate-200 dark:bg-slate-855" />
        <div className="h-20 w-2/3 rounded bg-slate-200 dark:bg-slate-855" />
        <div className="flex gap-4">
          <div className="h-10 w-36 rounded-full bg-slate-200 dark:bg-slate-855" />
          <div className="h-10 w-36 rounded-full bg-slate-200 dark:bg-slate-855" />
        </div>
      </div>
    </div>
  );
}

export function MovieListSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <MovieCardSkeleton key={idx} />
      ))}
    </div>
  );
}

export function ActorListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <ActorCardSkeleton key={idx} />
      ))}
    </div>
  );
}

export function ArticleListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {Array.from({ length: count }).map((_, idx) => (
        <ArticleCardSkeleton key={idx} />
      ))}
    </div>
  );
}
