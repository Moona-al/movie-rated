"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "./ThemeProvider";
import { Search, Sun, Moon, Key, Loader2, X, ChevronRight, Check, AlertCircle, Menu } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Movie, Actor } from "@/types";

export default function Navbar() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  
  // Search Autocomplete State
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<{ movies: Movie[]; actors: Actor[] }>({ movies: [], actors: [] });
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // TMDB Key Settings State
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(false);

  // Mobile menu
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Check if TMDB is connected
    const checkConnection = async () => {
      try {
        const res = await fetch("/api/status");
        const data = await res.json();
        setIsConnected(data.connected);
      } catch (e) {
        setIsConnected(false);
      }
    };
    checkConnection();

    // Check if there is an existing cookie for API key
    const match = document.cookie.match(new RegExp("(^| )tmdb_api_key=([^;]+)"));
    if (match) {
      setApiKeyInput(decodeURIComponent(match[2]));
    }
  }, []);

  // Handle outside click for search suggestions
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // Autocomplete fetcher
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions({ movies: [], actors: [] });
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setSearchLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
        const data = await res.json();
        setSuggestions(data);
        setShowSuggestions(true);
      } catch (err) {
        console.error(err);
      } finally {
        setSearchLoading(false);
      }
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setShowSuggestions(false);
    }
  };

  const saveApiKey = async () => {
    setCheckingStatus(true);
    try {
      const res = await fetch("/api/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apiKey: apiKeyInput.trim() }),
      });
      
      if (res.ok) {
        // Validate if new key works
        const statusRes = await fetch("/api/status");
        const statusData = await statusRes.json();
        setIsConnected(statusData.connected);
        setIsDrawerOpen(false);
        router.refresh();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setCheckingStatus(false);
    }
  };

  const removeApiKey = async () => {
    setCheckingStatus(true);
    try {
      await fetch("/api/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apiKey: "" }),
      });
      setApiKeyInput("");
      setIsConnected(false);
      setIsDrawerOpen(false);
      router.refresh();
    } catch (e) {
      console.error(e);
    } finally {
      setCheckingStatus(false);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/50 bg-white/80 backdrop-blur-md dark:border-slate-800/50 dark:bg-slate-950/80 transition-colors duration-300">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-heading text-2xl font-extrabold tracking-tight text-blue-600 dark:text-blue-400">
              Peace<span className="text-slate-900 dark:text-white">Verse</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 text-sm font-medium">
            <Link href="/" className="text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors">
              Home
            </Link>
            <Link href="/movies" className="text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors">
              Movies
            </Link>
            <Link href="/articles" className="text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors">
              Articles
            </Link>
            <Link href="/categories" className="text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors">
              Categories
            </Link>
            <Link href="/about" className="text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors">
              About
            </Link>
          </nav>

          {/* Search bar & Settings */}
          <div className="flex items-center gap-4">
            {/* Search Input Container */}
            <div ref={searchRef} className="relative hidden sm:block w-64 md:w-80">
              <form onSubmit={handleSearchSubmit}>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search movies, actors..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setShowSuggestions(true)}
                    className="w-full rounded-full border border-slate-200 bg-slate-50 py-1.5 pl-4 pr-10 text-sm outline-none focus:border-blue-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:focus:border-blue-500 dark:focus:bg-slate-800 transition-all text-slate-900 dark:text-white"
                  />
                  <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-500">
                    {searchLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Search className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </form>

              {/* Autocomplete Dropdown */}
              <AnimatePresence>
                {showSuggestions && searchQuery.trim() && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 right-0 mt-2 max-h-96 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-slate-950 z-50"
                  >
                    {suggestions.movies.length === 0 && suggestions.actors.length === 0 ? (
                      <div className="p-4 text-center text-sm text-slate-500 dark:text-slate-400">
                        No results found for "{searchQuery}"
                      </div>
                    ) : (
                      <>
                        {suggestions.movies.length > 0 && (
                          <div className="mb-2">
                            <h3 className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                              Movies
                            </h3>
                            {suggestions.movies.map((movie) => (
                              <button
                                key={movie.id}
                                onClick={() => {
                                  router.push(`/movie/${movie.id}`);
                                  setShowSuggestions(false);
                                }}
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-800 dark:text-slate-200"
                              >
                                <div className="h-8 w-6 bg-slate-200 rounded overflow-hidden flex-shrink-0">
                                  {movie.poster_path ? (
                                    <img
                                      src={
                                        movie.poster_path.startsWith("http")
                                          ? movie.poster_path
                                          : `https://image.tmdb.org/t/p/w92${movie.poster_path}`
                                      }
                                      alt=""
                                      className="h-full w-full object-cover"
                                    />
                                  ) : null}
                                </div>
                                <div className="overflow-hidden">
                                  <p className="truncate font-medium">{movie.title}</p>
                                  <p className="text-xs text-slate-400">
                                    {movie.release_date ? movie.release_date.split("-")[0] : ""}
                                  </p>
                                </div>
                              </button>
                            ))}
                          </div>
                        )}

                        {suggestions.actors.length > 0 && (
                          <div>
                            <h3 className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                              People
                            </h3>
                            {suggestions.actors.map((actor) => (
                              <button
                                key={actor.id}
                                onClick={() => {
                                  router.push(`/search?q=${encodeURIComponent(actor.name)}`);
                                  setShowSuggestions(false);
                                }}
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-800 dark:text-slate-200"
                              >
                                <div className="h-8 w-8 rounded-full bg-slate-200 overflow-hidden flex-shrink-0">
                                  {actor.profile_path ? (
                                    <img
                                      src={
                                        actor.profile_path.startsWith("http")
                                          ? actor.profile_path
                                          : `https://image.tmdb.org/t/p/w92${actor.profile_path}`
                                      }
                                      alt=""
                                      className="h-full w-full object-cover"
                                    />
                                  ) : null}
                                </div>
                                <div>
                                  <p className="font-medium text-xs">{actor.name}</p>
                                  <p className="text-[10px] text-slate-400">{actor.known_for_department}</p>
                                </div>
                              </button>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* TMDB Connection Indicator */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 py-1.5 px-3.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <span className={`h-2 w-2 rounded-full ${isConnected ? "bg-green-500 animate-pulse" : "bg-amber-500"}`} />
              <span className="hidden sm:inline">{isConnected ? "Connected" : "Demo Mode"}</span>
              <Key className="h-3.5 w-3.5 ml-0.5 text-slate-400" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 z-30 sticky top-16"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {[
                { href: "/", label: "Home" },
                { href: "/movies", label: "Movies" },
                { href: "/articles", label: "Articles" },
                { href: "/categories", label: "Categories" },
                { href: "/about", label: "About" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-blue-400 transition-colors"
                >
                  {link.label}
                  <ChevronRight className="h-4 w-4 opacity-40" />
                </Link>
              ))}
              {/* Mobile search */}
              <form onSubmit={handleSearchSubmit} className="pt-2">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search movies, actors..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-4 pr-10 text-sm outline-none focus:border-blue-500 focus:bg-white text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:focus:bg-slate-800 dark:text-white transition-all"
                  />
                  <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Search className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Drawer Settings Panel (TMDB Connector) */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 right-0 top-0 z-50 w-full max-w-md border-l border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-950 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
                  <h2 className="text-heading text-lg font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                    <Key className="h-5 w-5 text-blue-600" />
                    TMDB Configuration
                  </h2>
                  <button
                    onClick={() => setIsDrawerOpen(false)}
                    className="rounded-full p-1.5 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-6 space-y-6">
                  {/* Status Banner */}
                  <div className={`flex items-start gap-3 rounded-xl p-4 text-sm ${isConnected ? "bg-green-50 text-green-800 dark:bg-green-950/20 dark:text-green-300" : "bg-amber-50 text-amber-800 dark:bg-amber-950/20 dark:text-amber-300"}`}>
                    {isConnected ? (
                      <Check className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                    )}
                    <div>
                      <p className="font-semibold">{isConnected ? "Successfully Connected" : "Running in Demo Mode"}</p>
                      <p className="mt-1 leading-relaxed opacity-90">
                        {isConnected
                          ? "PeaceVerse is connected to the live TMDB API. All searches, movie descriptions, and trailers are served in real-time."
                          : "PeaceVerse is currently running on high-quality mock data. Connect your TMDB API Key/Read Access Token below to view live data."}
                      </p>
                    </div>
                  </div>

                  {/* Input Form */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                      TMDB API Key / Read Access Token
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Paste your TMDB API Key (short v3) or Read Access Token (long v4)..."
                      value={apiKeyInput}
                      onChange={(e) => setApiKeyInput(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm outline-none focus:border-blue-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:focus:border-blue-500 dark:focus:bg-slate-800 transition-all font-mono text-slate-800 dark:text-slate-200"
                    />
                    <p className="mt-2 text-xs text-slate-400 leading-normal">
                      Get a free API key by signing up at{" "}
                      <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">
                        themoviedb.org
                      </a>. Both short API Keys and long Read Access Tokens are supported.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                {apiKeyInput.trim() && (
                  <button
                    disabled={checkingStatus}
                    onClick={removeApiKey}
                    className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold hover:bg-slate-50 text-red-600 dark:border-slate-800 dark:hover:bg-slate-900 disabled:opacity-50"
                  >
                    Disconnect
                  </button>
                )}
                <button
                  disabled={checkingStatus || !apiKeyInput.trim()}
                  onClick={saveApiKey}
                  className="flex-1 rounded-xl bg-blue-600 hover:bg-blue-700 text-white py-3 text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {checkingStatus && <Loader2 className="h-4 w-4 animate-spin" />}
                  Save Settings
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
