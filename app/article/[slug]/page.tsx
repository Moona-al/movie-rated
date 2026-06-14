import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Calendar, Clock, BookOpen, Star, User, Film, ChevronRight } from "lucide-react";
import { getArticleBySlug, getRelatedArticles } from "@/services/articles";
import { getMovieDetails, getMovieCredits, getTMDBImageUrl } from "@/services/tmdb";
import ShareButtons from "@/components/ShareButtons";
import ArticleCard from "@/components/ArticleCard";

interface ArticleDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ArticleDetailProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const article = await getArticleBySlug(slug);
    if (!article) return { title: "Review Article" };
    return {
      title: article.title,
      description: article.excerpt,
      openGraph: {
        images: [article.coverImage],
      },
    };
  } catch (e) {
    return { title: "Review Article" };
  }
}

export default async function ArticleDetailPage({ params }: ArticleDetailProps) {
  const { slug } = await params;
  
  // Fetch the article
  const article = await getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  // Fetch the linked movie and credits for the sidebar
  const [movie, credits, related] = await Promise.all([
    getMovieDetails(article.movieId),
    getMovieCredits(article.movieId),
    getRelatedArticles(slug, article.category),
  ]);

  const director = credits.crew.find((c) => c.job === "Director")?.name || "Unknown Director";
  const movieYear = movie.release_date ? new Date(movie.release_date).getFullYear() : "N/A";
  const movieRating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";

  const articlePublishDate = new Date(article.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="flex flex-col w-full pb-16">
      {/* 1. Large Cover Hero Banner */}
      <div className="relative w-full h-[300px] sm:h-[400px] bg-slate-950 overflow-hidden">
        <img
          src={article.coverImage}
          alt={article.title}
          className="h-full w-full object-cover opacity-60 dark:opacity-40"
        />
        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-950/20 to-transparent dark:from-slate-950" />
        <div className="absolute inset-0 bg-slate-950/10" />

        {/* Navigation Breadcrumb overlay */}
        <div className="absolute bottom-6 left-4 sm:left-6 lg:left-8 z-10 text-white flex items-center gap-2 text-xs font-semibold">
          <Link href="/articles" className="hover:text-blue-400 transition-colors">
            Reviews
          </Link>
          <ChevronRight className="h-3 w-3 opacity-60" />
          <span className="opacity-80 truncate max-w-[200px] sm:max-w-xs">{article.title}</span>
        </div>
      </div>

      {/* 2. Page Content Grid */}
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left / Center: Article Contents (Takes 8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-4">
              <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white uppercase tracking-wider">
                {article.category}
              </span>
              <h1 className="text-heading text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-950 dark:text-white leading-tight">
                {article.title}
              </h1>
              
              {/* Writer info & Date */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 dark:text-slate-500 py-2 border-y border-slate-100 dark:border-slate-800/60">
                <div className="flex items-center gap-2">
                  <img
                    src={article.author.avatar}
                    alt={article.author.name}
                    className="h-7 w-7 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                  />
                  <span className="font-bold text-slate-800 dark:text-slate-200">{article.author.name}</span>
                </div>
                <span className="h-1.5 w-1.5 rounded-full bg-slate-200 dark:bg-slate-800" />
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {articlePublishDate}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-slate-200 dark:bg-slate-800" />
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readingTime}
                </span>
              </div>
            </div>

            {/* Editorial Excerpt Box */}
            <div className="border-l-4 border-blue-600 bg-slate-55 p-4 rounded-r-xl dark:bg-slate-900/40 text-slate-500 dark:text-slate-400 text-sm italic leading-relaxed">
              "{article.excerpt}"
            </div>

            {/* Rich Text Body rendering */}
            <article className="prose max-w-none text-slate-600 dark:text-slate-350 text-sm sm:text-base leading-relaxed space-y-6">
              {/* Splitting standard generated markdown text into styled paragraphs */}
              {article.content.split("\n\n").map((para, idx) => {
                if (para.startsWith("#")) {
                  const title = para.replace(/#+/g, "").trim();
                  return (
                    <h2 key={idx} className="text-heading text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white pt-4 border-b border-slate-100 pb-2 dark:border-slate-850">
                      {title}
                    </h2>
                  );
                }
                if (para.startsWith(">")) {
                  const blockquote = para.replace(/^>\s*/, "").replace(/"/g, "").trim();
                  return (
                    <blockquote key={idx} className="border-l-4 border-slate-300 dark:border-slate-800 pl-4 py-2 italic text-slate-400 my-4 text-xs sm:text-sm">
                      "{blockquote}"
                    </blockquote>
                  );
                }
                if (para.startsWith("---")) {
                  return <hr key={idx} className="border-slate-200 dark:border-slate-850 my-6" />;
                }
                
                // standard paragraphs
                return (
                  <p key={idx} className="leading-relaxed">
                    {para.split("**").map((text, sIdx) => {
                      if (sIdx % 2 === 1) {
                        return <strong key={sIdx} className="font-bold text-slate-850 dark:text-slate-100">{text}</strong>;
                      }
                      return text.split("*").map((iText, iIdx) => {
                        if (iIdx % 2 === 1) {
                          return <em key={iIdx} className="italic text-slate-850 dark:text-slate-200">{iText}</em>;
                        }
                        return iText;
                      });
                    })}
                  </p>
                );
              })}
            </article>
          </div>

          {/* Right: Sidebar widgets (Takes 4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Movie Info Sidebar Card */}
            <div className="rounded-2xl border border-slate-200/50 bg-white p-5 dark:border-slate-800/50 dark:bg-slate-900 shadow-sm transition-colors">
              <h3 className="text-heading text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5">
                <Film className="h-4 w-4" />
                Featured Movie
              </h3>
              
              <div className="flex gap-4">
                {/* Poster */}
                <div className="h-24 w-16 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0 border border-slate-200/50 dark:border-slate-800/50">
                  <img
                    src={getTMDBImageUrl(movie.poster_path)}
                    alt={movie.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                {/* Text details */}
                <div className="space-y-1">
                  <h4 className="font-extrabold text-sm leading-snug text-slate-950 dark:text-white">
                    {movie.title}
                  </h4>
                  <p className="text-[11px] text-slate-400">Directed by {director}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs bg-slate-100 dark:bg-slate-800 rounded px-1.5 py-0.5 text-slate-500 font-medium">
                      {movieYear}
                    </span>
                    <span className="text-xs flex items-center gap-0.5 text-amber-500 font-bold">
                      <Star className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
                      {movieRating}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                <Link
                  href={`/movie/${movie.id}`}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-xs font-bold hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-850 text-slate-800 dark:text-slate-350 transition-colors"
                >
                  View Full Movie Details
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Share Panel */}
            <ShareButtons title={article.title} />

          </div>
        </div>

        {/* 3. Related Articles Recommendations */}
        <section className="space-y-6 pt-6 border-t border-slate-200/60 dark:border-slate-800/60">
          <h2 className="text-heading text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            Related Reviews & Recommendations
          </h2>
          {related.length === 0 ? (
            <p className="text-sm text-slate-400">No related reviews found.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((relArticle) => (
                <ArticleCard key={relArticle.slug} article={relArticle} />
              ))}
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
