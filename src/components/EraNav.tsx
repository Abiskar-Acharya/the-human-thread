"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Era } from "@/data/eras";
import { scrollToElement } from "@/lib/smooth-scroll";

interface EraNavProps {
  eras: Era[];
}

export default function EraNav({ eras }: EraNavProps) {
  const [activeEra, setActiveEra] = useState<number>(1);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? scrollTop / docHeight : 0);
      setIsVisible(scrollTop > window.innerHeight * 0.5);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = Number(entry.target.id.replace("era-", ""));
            if (!isNaN(id)) setActiveEra(id);
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    eras.forEach((era) => {
      const el = document.getElementById(`era-${era.id}`);
      if (el) observer.observe(el);
    });

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [eras]);

  // Auto-scroll the active era pill into view. Scroll ONLY the horizontal
  // pill container — scrollIntoView also scrolls the page itself, which
  // yanks the user's scroll position every time the active era changes.
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const activeBtn = container.querySelector<HTMLElement>(`[data-era-id="${activeEra}"]`);
    if (activeBtn) {
      const target =
        activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.clientWidth / 2;
      container.scrollTo({ left: target, behavior: "smooth" });
    }
  }, [activeEra]);

  const scrollToEra = (eraId: number) => {
    const section = document.getElementById(`era-${eraId}`);
    if (section) {
      scrollToElement(section);
    }
  };

  const currentEra = eras.find((e) => e.id === activeEra);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 left-0 right-0 z-50"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-void/80 backdrop-blur-md border-b border-parchment/8" />

          {/* Content */}
          <div className="relative max-w-content mx-auto px-4 md:px-6">
            <div className="flex items-center h-12 gap-4">
              {/* Title */}
              <span className="font-heading text-sm italic text-parchment shrink-0 hidden sm:block">
                The Human Thread
              </span>

              {/* Divider */}
              <div className="hidden sm:block w-px h-5 bg-parchment/15 shrink-0" />

              {/* Scrollable era pills */}
              <div
                ref={scrollContainerRef}
                className="flex items-center gap-1 overflow-x-auto no-scrollbar flex-1"
              >
                {eras.map((era) => {
                  const isActive = activeEra === era.id;
                  return (
                    <button
                      key={era.id}
                      data-era-id={era.id}
                      onClick={() => scrollToEra(era.id)}
                      className="shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-all duration-200 text-[10px] font-mono tracking-wider uppercase whitespace-nowrap"
                      style={{
                        backgroundColor: isActive ? `${era.accent}20` : "transparent",
                        color: isActive ? era.accent : "var(--color-parchment-dim)",
                        border: isActive ? `1px solid ${era.accent}30` : "1px solid transparent",
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{
                          backgroundColor: isActive ? era.accent : "var(--color-parchment-dim)",
                          opacity: isActive ? 1 : 0.3,
                        }}
                      />
                      <span className="hidden md:inline">{era.name}</span>
                      <span className="md:hidden">{era.number}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent">
            <motion.div
              className="h-full origin-left"
              style={{
                scaleX: scrollProgress,
                backgroundColor: currentEra?.accent ?? "#8B7355",
              }}
            />
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
