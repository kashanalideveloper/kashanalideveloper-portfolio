// src/app/Components/SearchModal.jsx
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { PROJECT_DATA } from "../lib/projects";
import { SERVICES_DATA } from "../lib/services-data";
import { ARTICLES } from "../lib/blog";

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const previousActiveElementRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      previousActiveElementRef.current = document.activeElement;
      setTimeout(() => inputRef.current?.focus(), 50);
      
      const handleKeyDown = (e) => {
        if (e.key === "Escape") {
          onClose();
        }
      };

      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";

      return () => {
        document.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "unset";
        if (previousActiveElementRef.current && typeof previousActiveElementRef.current.focus === "function") {
          previousActiveElementRef.current.focus();
        }
      };
    } else {
      // Query resets on remount since component returns null when closed
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const keywords = q.split(/\s+/).filter(Boolean);

  const matchScore = (text) => {
    const lower = text.toLowerCase();
    let score = 0;
    keywords.forEach((kw) => {
      if (lower.includes(kw)) score += 1;
    });
    return score;
  };

  const matchingProjects = q
    ? PROJECT_DATA.filter((p) => {
        const titleMatch = matchScore(p.title);
        const descMatch = matchScore(p.description);
        const catMatch = matchScore(p.category);
        const techMatch = p.techStack ? p.techStack.some(t => matchScore(t) > 0) : false;
        return titleMatch > 0 || descMatch > 0 || catMatch > 0 || techMatch;
      }).sort((a, b) => {
        const scoreA = matchScore(a.title) * 2 + matchScore(a.description);
        const scoreB = matchScore(b.title) * 2 + matchScore(b.description);
        return scoreB - scoreA;
      })
    : [];

  const matchingServices = q
    ? Object.values(SERVICES_DATA).filter((s) => {
        return matchScore(s.title) > 0 || matchScore(s.description) > 0;
      }).sort((a, b) => {
        return matchScore(b.title) - matchScore(a.title);
      })
    : [];

  const matchingArticles = q
    ? ARTICLES.filter((a) => {
        return matchScore(a.title) > 0 || matchScore(a.excerpt) > 0 || matchScore(a.category) > 0;
      }).sort((a, b) => {
        return matchScore(b.title) - matchScore(a.title);
      })
    : [];

  const hasResults =
    matchingProjects.length > 0 ||
    matchingServices.length > 0 ||
    matchingArticles.length > 0;

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col justify-start bg-slate-900/90 dark:bg-slate-950/95 backdrop-blur-xl p-4 sm:p-10 md:p-16 overflow-y-auto min-h-screen"
      onClick={onClose}
    >
      {/* Top Right Close Button */}
      <button
        onClick={onClose}
        className="fixed top-6 right-6 sm:top-8 sm:right-10 flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 transition-all cursor-pointer z-20 shadow-xl"
        aria-label="Close search"
      >
        <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>

      <div className="w-full max-w-5xl mx-auto flex flex-col pt-12 sm:pt-16 pb-16" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center px-6 py-5 sm:px-8 sm:py-6 border border-brandLine/60 bg-white dark:bg-brandCard rounded-3xl shadow-2xl backdrop-blur-xl w-full">
          <svg
            className="w-7 h-7 sm:w-8 sm:h-8 text-brandMuted mr-4 sm:mr-5 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, services, tech stack, articles..."
            className="w-full text-lg sm:text-2xl text-brandInk dark:text-white bg-transparent focus:outline-none placeholder:text-slate-400 dark:placeholder:text-slate-400 font-sans"
          />
          <button
            onClick={onClose}
            className="hidden sm:inline-block text-xs font-mono text-brandMuted hover:text-brandInk px-3 py-1.5 rounded-lg bg-brandSoft ml-3 cursor-pointer"
          >
            ESC
          </button>
        </div>

        <div className="mt-8 max-h-[75vh] overflow-y-auto space-y-6 pr-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {!q && (
            <div className="text-center py-12 px-4 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
              <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-brandPrimary/20 border border-brandPrimary/30 flex items-center justify-center text-brandPrimary">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </div>
              <p className="text-base sm:text-lg font-semibold text-white mb-1">
                Type to search across projects, services & articles
              </p>
              <p className="text-xs sm:text-sm text-slate-300 font-normal max-w-md mx-auto">
                Search by keyword, technology (Next.js, React, WordPress) or client requirements
              </p>
            </div>
          )}

          {q && !hasResults && (
            <div className="text-center py-12 px-4 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
              <p className="text-base font-semibold text-white mb-1">
                No results found for &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-slate-300">
                Try searching for keywords like &ldquo;Next.js&rdquo;, &ldquo;React&rdquo;, &ldquo;WordPress&rdquo;, or &ldquo;Development&rdquo;.
              </p>
            </div>
          )}

          {matchingServices.length > 0 && (
            <div className="bg-white/80 dark:bg-brandCard/80 backdrop-blur-xl border border-brandLine/60 rounded-3xl p-6 shadow-xl">
              <h3 className="text-xs font-mono tracking-widest text-brandPrimary uppercase mb-4 font-bold flex items-center gap-2">
                <span>Services</span>
                <span className="px-2 py-0.5 rounded-full bg-brandPrimary/10 text-brandPrimary text-[10px]">
                  {matchingServices.length}
                </span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchingServices.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    onClick={onClose}
                    className="block p-4 rounded-2xl bg-brandSoft/50 hover:bg-brandPrimary/10 border border-brandLine/40 transition-all group"
                  >
                    <p className="text-sm font-bold text-brandInk dark:text-white group-hover:text-brandPrimary transition-colors">
                      {s.title}
                    </p>
                    <p className="text-xs text-brandMuted dark:text-slate-300 line-clamp-2 mt-1">
                      {s.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchingProjects.length > 0 && (
            <div className="bg-white/80 dark:bg-brandCard/80 backdrop-blur-xl border border-brandLine/60 rounded-3xl p-6 shadow-xl">
              <h3 className="text-xs font-mono tracking-widest text-brandPrimary uppercase mb-4 font-bold flex items-center gap-2">
                <span>Projects</span>
                <span className="px-2 py-0.5 rounded-full bg-brandPrimary/10 text-brandPrimary text-[10px]">
                  {matchingProjects.length}
                </span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchingProjects.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/projects/${p.slug}`}
                    onClick={onClose}
                    className="block p-4 rounded-2xl bg-brandSoft/50 hover:bg-brandPrimary/10 border border-brandLine/40 transition-all group"
                  >
                    <p className="text-sm font-bold text-brandInk dark:text-white group-hover:text-brandPrimary transition-colors">
                      {p.title}
                    </p>
                    <p className="text-xs text-brandMuted dark:text-slate-300 line-clamp-2 mt-1">
                      {p.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchingArticles.length > 0 && (
            <div className="bg-white/80 dark:bg-brandCard/80 backdrop-blur-xl border border-brandLine/60 rounded-3xl p-6 shadow-xl">
              <h3 className="text-xs font-mono tracking-widest text-brandPrimary uppercase mb-4 font-bold flex items-center gap-2">
                <span>Articles</span>
                <span className="px-2 py-0.5 rounded-full bg-brandPrimary/10 text-brandPrimary text-[10px]">
                  {matchingArticles.length}
                </span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchingArticles.map((a) => (
                  <Link
                    key={a.slug}
                    href={`/blog/${a.slug}`}
                    onClick={onClose}
                    className="block p-4 rounded-2xl bg-brandSoft/50 hover:bg-brandPrimary/10 border border-brandLine/40 transition-all group"
                  >
                    <p className="text-sm font-bold text-brandInk dark:text-white group-hover:text-brandPrimary transition-colors">
                      {a.title}
                    </p>
                    <p className="text-xs text-brandMuted dark:text-slate-300 line-clamp-2 mt-1">
                      {a.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
