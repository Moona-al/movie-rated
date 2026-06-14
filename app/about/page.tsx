import React from "react";
import { Metadata } from "next";
import { Info, Film, Code, Sparkles, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "About PeaceVerse",
  description: "Learn more about PeaceVerse, a modern movie review magazine and cinematic database.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-12 animate-fade-in">
      {/* Page Header */}
      <div className="border-b border-slate-100 pb-5 dark:border-slate-800/60">
        <h1 className="text-heading text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
          <Info className="h-7 w-7 text-blue-600 dark:text-blue-400" />
          About PeaceVerse
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-500 mt-1.5 font-medium">
          The stories behind the screens, the voices of critics, and structural movie listings.
        </p>
      </div>

      {/* Main Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-slate-600 dark:text-slate-350">
        
        {/* Left Column: Mission */}
        <div className="md:col-span-2 space-y-6">
          <section className="space-y-3">
            <h2 className="text-heading text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-blue-500" />
              Our Mission
            </h2>
            <p className="text-sm leading-relaxed">
              At **PeaceVerse**, we believe cinema is more than just entertainment — it is an art form, a reflection of society, and a vehicle for empathy. Our platform is designed for cinephiles, movie enthusiasts, and casual viewers alike. By combining detailed TMDB movie listings (trailers, cast, crews, box office numbers) with analytical, editorial reviews, we create a unified space to discover and discuss stories.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-heading text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Film className="h-5 w-5 text-blue-500" />
              Visual Philosophy
            </h2>
            <p className="text-sm leading-relaxed">
              We draw visual inspiration from the clean grids of **Letterboxd**, the comprehensive data structure of **IMDb**, and the slick immersive backdrops of **Netflix**. With a white-mode dominant theme, bright blue focus colors, and glassmorphic card parameters, PeaceVerse provides a premium, responsive magazine layout that puts movie artwork front and center.
            </p>
          </section>
        </div>

        {/* Right Column: Tech Stack */}
        <div className="rounded-2xl border border-slate-200/50 bg-white/70 backdrop-blur-md p-6 dark:border-slate-800/50 dark:bg-slate-900/60 shadow-sm space-y-6">
          <h2 className="text-heading text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-850">
            <Code className="h-5 w-5 text-blue-500" />
            Built With
          </h2>
          
          <div className="space-y-4 text-xs font-semibold">
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-400">Core Framework</span>
              <span className="text-slate-700 dark:text-slate-350">Next.js 15 (App Router)</span>
            </div>
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-400">Language</span>
              <span className="text-slate-700 dark:text-slate-350">TypeScript</span>
            </div>
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-400">Styling</span>
              <span className="text-slate-700 dark:text-slate-350">Tailwind CSS (v4)</span>
            </div>
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-400">Animations</span>
              <span className="text-slate-700 dark:text-slate-350">Framer Motion</span>
            </div>
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-400">HTTP Client</span>
              <span className="text-slate-700 dark:text-slate-350">Axios</span>
            </div>
            <div className="flex justify-between items-center py-1.5">
              <span className="text-slate-400">Database Partner</span>
              <span className="text-slate-700 dark:text-slate-350">TMDB API</span>
            </div>
          </div>

          <div className="bg-blue-50/50 rounded-xl p-4 dark:bg-blue-950/10 text-slate-500 dark:text-slate-400 leading-normal flex items-start gap-2.5 text-[11px]">
            <Heart className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" />
            <span>
              This is an open source cinematic demonstration. All review texts are generated mock editorials or custom written articles.
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
