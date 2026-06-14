import React from "react";
import Link from "next/link";
import { Film, Globe } from "lucide-react";

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const GithubIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/50 bg-white dark:border-slate-800/50 dark:bg-slate-950 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-heading text-xl font-extrabold tracking-tight text-blue-600 dark:text-blue-400">
                Peace<span className="text-slate-900 dark:text-white">Verse</span>
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Your premium editorial guide to the world of cinema. Blending professional reviews, structured movie metadata, and a cinematic interface to bring you the stories behind the screens.
            </p>
            {/* Social icons */}
            <div className="flex space-x-4 text-slate-400 dark:text-slate-500">
              <a href="#" className="hover:text-blue-500 transition-colors">
                <TwitterIcon className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-500 transition-colors">
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-blue-500 transition-colors">
                <GithubIcon className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-500 transition-colors">
                <Globe className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-heading text-sm font-semibold uppercase tracking-wider text-slate-400">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/movies" className="text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors">
                  All Movies
                </Link>
              </li>
              <li>
                <Link href="/articles" className="text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors">
                  Articles & Reviews
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors">
                  Categories
                </Link>
              </li>
            </ul>
          </div>

          {/* TMDB Attribution */}
          <div className="space-y-4">
            <h3 className="text-heading text-sm font-semibold uppercase tracking-wider text-slate-400">
              API Partner
            </h3>
            <div className="flex items-start gap-3">
              {/* TMDB Green Logo */}
              <div className="h-10 w-10 flex-shrink-0 bg-slate-900 rounded-lg p-1.5 flex items-center justify-center border border-slate-800">
                <svg viewBox="0 0 100 100" fill="none" className="h-full w-full">
                  <path d="M50 0C22.4 0 0 22.4 0 50s22.4 50 50 50 50-22.4 50-50S77.6 0 50 0zm20.8 71.9c-.8 2-2.5 3.3-4.5 3.3H33.8c-2 0-3.7-1.3-4.5-3.3L19.4 47c-.7-1.8-.7-3.9 0-5.7l9.9-24.9c.8-2 2.5-3.3 4.5-3.3h32.5c2 0 3.7 1.3 4.5 3.3L80.7 41.3c.7 1.8.7 3.9 0 5.7l-9.9 24.9z" fill="#01b4e4" />
                </svg>
              </div>
              <p className="text-xs text-slate-400 leading-normal">
                This product uses the TMDB API but is not endorsed or certified by TMDB.
              </p>
            </div>
            <p className="text-[11px] text-slate-400 dark:text-slate-500">
              &copy; {new Date().getFullYear()} PeaceVerse. All rights reserved. Made with love for film.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
