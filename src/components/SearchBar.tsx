"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Era } from "@/data/eras";

interface SearchBarProps {
  eras: Era[];
  onSearch: (query: string) => void;
}

export default function SearchBar({ eras, onSearch }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const matchCount = useMemo(() => {
    if (!query.trim()) return 0;
    const q = query.toLowerCase();
    return eras.reduce(
      (count, era) =>
        count +
        era.events.filter(
          (event) =>
            event.title.toLowerCase().includes(q) ||
            event.brief.toLowerCase().includes(q) ||
            event.detail.toLowerCase().includes(q)
        ).length,
      0
    );
  }, [query, eras]);

  const handleChange = (value: string) => {
    setQuery(value);
    onSearch(value);
  };

  return (
    <div className="max-w-content mx-auto px-6 md:px-10 py-8">
      <div
        className="relative max-w-md transition-all duration-300"
        style={{
          transform: isFocused ? "scale(1.02)" : "scale(1)",
        }}
      >
        {/* Search icon */}
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-parchment-dim/40"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>

        <input
          type="text"
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Search events across all eras..."
          className="w-full pl-11 pr-20 py-3 bg-ink/60 border border-parchment/8 rounded-sm text-sm text-parchment placeholder:text-parchment-dim/30 font-body focus:outline-none focus:border-parchment/20 transition-colors duration-300"
        />

        {/* Match count + clear */}
        <AnimatePresence>
          {query && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2"
            >
              <span className="font-mono text-[10px] text-parchment-dim/60">
                {matchCount} found
              </span>
              <button
                onClick={() => handleChange("")}
                className="w-5 h-5 flex items-center justify-center text-parchment-dim/40 hover:text-parchment transition-colors"
                aria-label="Clear search"
              >
                &times;
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
