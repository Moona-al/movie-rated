"use client";

import React, { useState } from "react";
import { Share2, Link, Check } from "lucide-react";

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
  >
    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
  </svg>
);

interface ShareButtonsProps {
  title: string;
}

export default function ShareButtons({ title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const getUrl = () => {
    if (typeof window !== "undefined") {
      return window.location.href;
    }
    return "";
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getUrl());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareTwitter = () => {
    const url = encodeURIComponent(getUrl());
    const text = encodeURIComponent(`Check out this review: "${title}" on PeaceVerse!`);
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, "_blank");
  };

  const shareFacebook = () => {
    const url = encodeURIComponent(getUrl());
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank");
  };

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/50 bg-white p-5 dark:border-slate-800/50 dark:bg-slate-900 shadow-sm transition-colors">
      <h3 className="text-heading text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
        <Share2 className="h-4 w-4" />
        Share This Review
      </h3>
      <div className="flex flex-wrap gap-2 mt-2">
        <button
          onClick={shareTwitter}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white py-2 px-3 text-xs font-bold transition-all"
        >
          <TwitterIcon className="h-4 w-4 fill-white stroke-none" />
          <span>Twitter</span>
        </button>
        <button
          onClick={shareFacebook}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-750 text-white py-2 px-3 text-xs font-bold transition-all"
        >
          <FacebookIcon className="h-4 w-4 fill-white stroke-none" />
          <span>Facebook</span>
        </button>
        <button
          onClick={handleCopy}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-350 py-2 px-3 text-xs font-bold transition-all"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-green-500" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Link className="h-4 w-4" />
              <span>Copy Link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
