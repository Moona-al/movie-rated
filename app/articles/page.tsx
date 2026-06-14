import React from "react";
import { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { getArticles } from "@/services/articles";
import ArticleCard from "@/components/ArticleCard";

export const metadata: Metadata = {
  title: "Reviews & Articles",
  description: "Read the latest in-depth film reviews, editorial features, and cinema analysis on PeaceVerse.",
};

export const revalidate = 1800; // Cache for 30 minutes

export default async function ArticlesPage() {
  const articles = await getArticles();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      {/* Page Header */}
      <div className="border-b border-slate-100 pb-5 dark:border-slate-800/60">
        <h1 className="text-heading text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
          <BookOpen className="h-7 w-7 text-blue-600 dark:text-blue-400" />
          Articles & Reviews
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-500 mt-1.5">
          In-depth critiques, character studies, and film retrospectives penned by our editorial staff.
        </p>
      </div>

      {articles.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          No articles published yet. Check back soon!
        </div>
      ) : (
        <div className="space-y-10">
          {/* Featured Article Banner */}
          <ArticleCard article={articles[0]} featured={true} />

          {/* Grid of other articles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
            {articles.slice(1).map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
