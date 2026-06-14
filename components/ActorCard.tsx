"use client";

import React from "react";
import Link from "next/link";
import { User } from "lucide-react";
import { motion } from "framer-motion";
import { Actor } from "@/types";
import { getTMDBImageUrl } from "@/services/tmdb";

interface ActorCardProps {
  actor: Actor;
}

export default function ActorCard({ actor }: ActorCardProps) {
  const profileUrl = getTMDBImageUrl(actor.profile_path, "w500");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.3 }}
      className="group flex flex-col items-center text-center p-4 rounded-2xl border border-slate-200/50 bg-white/70 backdrop-blur-md dark:border-slate-800/50 dark:bg-slate-900/60 shadow-sm transition-all duration-300 hover:border-blue-500/50 hover:shadow-md"
    >
      {/* Profile Image Container */}
      <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-slate-100 bg-slate-100 dark:border-slate-800 dark:bg-slate-950 shadow-inner">
        {actor.profile_path ? (
          <img
            src={profileUrl}
            alt={actor.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-400">
            <User className="h-12 w-12" />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="mt-4 space-y-1">
        <h3 className="text-heading text-sm font-bold text-slate-800 dark:text-slate-100">
          {actor.name}
        </h3>
        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          {actor.known_for_department}
        </p>
      </div>

      {/* Known For Sub-items */}
      {actor.known_for && actor.known_for.length > 0 && (
        <div className="mt-3 w-full border-t border-slate-100 pt-3 dark:border-slate-800">
          <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Known For</p>
          <div className="flex flex-wrap justify-center gap-1.5">
            {actor.known_for.slice(0, 2).map((item) => (
              <Link
                key={item.id}
                href={item.media_type === "movie" ? `/movie/${item.id}` : `/search?q=${encodeURIComponent(item.name || "")}`}
                className="rounded-full bg-slate-100/80 px-2 py-0.5 text-[9px] font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-600 dark:bg-slate-800/60 dark:text-slate-400 dark:hover:bg-slate-850 dark:hover:text-blue-400 transition-colors"
              >
                {item.title || item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
