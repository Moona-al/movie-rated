"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, Calendar, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Article } from "@/types";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const publishDate = new Date(article.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  if (featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="group relative grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-3xl border border-slate-200/50 bg-white/70 backdrop-blur-md shadow-sm dark:border-slate-800/50 dark:bg-slate-900/60 transition-all duration-300 hover:border-blue-500/50"
      >
        {/* Cover Image */}
        <Link href={`/article/${article.slug}`} className="relative block aspect-[16/10] lg:aspect-auto overflow-hidden bg-slate-100 dark:bg-slate-950">
          <img
            src={article.coverImage}
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <div className="absolute left-4 top-4 rounded-full bg-blue-600 px-3.5 py-1 text-xs font-semibold text-white uppercase tracking-wider">
            {article.category}
          </div>
        </Link>

        {/* Content Info */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {publishDate}
              </span>
              <span className="flex items-center gap-1">
                <BookOpen className="h-3.5 w-3.5" />
                {article.readingTime}
              </span>
            </div>

            <Link href={`/article/${article.slug}`} className="block">
              <h2 className="text-heading text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors leading-tight">
                {article.title}
              </h2>
            </Link>

            <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-3">
              {article.excerpt}
            </p>
          </div>

          {/* Author & Read button */}
          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-6 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <img
                src={article.author.avatar}
                alt={article.author.name}
                className="h-9 w-9 rounded-full object-cover border border-slate-200 dark:border-slate-700"
              />
              <div>
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{article.author.name}</p>
                <p className="text-[10px] text-slate-400 font-medium">Film Critic</p>
              </div>
            </div>

            <Link
              href={`/article/${article.slug}`}
              className="flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
            >
              Read Article
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </motion.div>
    );
  }

  // Non-featured Grid Article Card
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/50 bg-white/70 backdrop-blur-md shadow-sm dark:border-slate-800/50 dark:bg-slate-900/60 transition-all duration-300 hover:border-blue-500/50 hover:shadow-md"
    >
      {/* Cover Image */}
      <Link href={`/article/${article.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-950">
        <img
          src={article.coverImage}
          alt={article.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 rounded-full bg-blue-600/90 px-2.5 py-0.5 text-[10px] font-semibold text-white uppercase tracking-wider backdrop-blur-sm">
          {article.category}
        </div>
      </Link>

      {/* Content Info */}
      <div className="flex flex-col p-5 flex-grow justify-between">
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-[11px] font-medium text-slate-400">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {publishDate}
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="h-3.5 w-3.5" />
              {article.readingTime}
            </span>
          </div>

          <Link href={`/article/${article.slug}`} className="block">
            <h3 className="text-heading text-base font-bold text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors leading-snug line-clamp-2">
              {article.title}
            </h3>
          </Link>

          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-2">
            {article.excerpt}
          </p>
        </div>

        {/* Author Footer */}
        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="h-7 w-7 rounded-full object-cover"
            />
            <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">{article.author.name}</span>
          </div>

          <Link
            href={`/article/${article.slug}`}
            className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1 hover:underline"
          >
            Read
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
