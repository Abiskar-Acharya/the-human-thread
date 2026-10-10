"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, type MotionValue } from "framer-motion";
import dynamic from "next/dynamic";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Transient one-shot burst — mounted only while a node is being crossed, so we
// never hold more than one WebGL context alive at a time.
const ParticleBurst = dynamic(() => import("./three/ParticleBurst"), { ssr: false });

interface ProgressThreadProps {
  eraAccents: Array<{ id: number; accent: string }>;
}

interface EraStation {
  id: number;
  accent: string;
  fraction: number; // 0..1 position of the era's centre in total scroll
}

/* ------------------------------------------------------------------ */
/*  A single breathing era node docked on the spine at its fraction.   */
/* ------------------------------------------------------------------ */
function EraNode({
  station,
  scrollYProgress,
  reducedMotion,
}: {
  station: EraStation;
  scrollYProgress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const { fraction, accent } = station;
  // Scroll-driven scale + brightness, applied imperatively to a plain element.
  // (Binding useTransform scale/opacity onto a motion element that also carries
  // a CSS transform makes motion-dom attempt a WAAPI keyframe animation with
  // out-of-range offsets, which throws — so we drive it by hand instead.)
  const ref = useRef<HTMLDivElement>(null);

  const apply = (v: number) => {
    const el = ref.current;
    if (!el) return;
    const d = Math.abs(v - fraction);
    const scale = d >= 0.02 ? 0.6 : 0.6 + (1 - d / 0.02) * 0.6;
    let opacity: number;
    if (v <= fraction - 0.05 || v >= fraction + 0.2) opacity = 0.35;
    else if (v < fraction) opacity = 0.35 + ((v - (fraction - 0.05)) / 0.05) * 0.65;
    else if (v <= fraction + 0.15) opacity = 1;
    else opacity = 1 - ((v - (fraction + 0.15)) / 0.05) * 0.65;
    el.style.transform = `scale(${scale.toFixed(3)})`;
    el.style.opacity = opacity.toFixed(3);
  };

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!reducedMotion) apply(v);
  });
  useEffect(() => {
    if (reducedMotion) return;
    apply(scrollYProgress.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  return (
    <div
      className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{ top: `${fraction * 100}%` }}
    >
      <div ref={ref} className="relative" style={reducedMotion ? { opacity: 0.5 } : undefined}>
        {/* orbiting ring around the active node (CSS-driven) */}
        {!reducedMotion && (
          <span
            className="era-node-ring absolute left-1/2 top-1/2 h-[14px] w-[14px] -translate-x-1/2 -translate-y-1/2 rounded-full border"
            style={{ borderColor: `${accent}55`, borderWidth: 0.5 }}
          />
        )}
        {/* the node itself */}
        <span
          className={reducedMotion ? "block h-[6px] w-[6px] rounded-full" : "era-node-core block h-[6px] w-[6px] rounded-full"}
          style={{
            backgroundColor: accent,
            boxShadow: `0 0 12px ${accent}60, 0 0 4px ${accent}40`,
          }}
        />
      </div>
    </div>
  );
}

export default function ProgressThread({ eraAccents }: ProgressThreadProps) {
  const { scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotion();
  const [currentAccent, setCurrentAccent] = useState(eraAccents[0]?.accent || "#d4a574");
  const [stations, setStations] = useState<EraStation[]>([]);
  const [burst, setBurst] = useState<{ key: number; accent: string; fraction: number } | null>(null);
  const lastNodeRef = useRef<number>(-1);
  const burstTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Accent shift as sections scroll through the reading band.
  useEffect(() => {
    const sections = document.querySelectorAll("[data-accent]");
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const accent = (entry.target as HTMLElement).dataset.accent;
            if (accent) setCurrentAccent(accent);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Measure each era section's fractional position once (and on resize) — never
  // per frame. Uses the section centre so the node sits mid-era.
  useEffect(() => {
    const measure = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const next: EraStation[] = [];
      eraAccents.forEach(({ id, accent }) => {
        const el = document.getElementById(`era-${id}`);
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY;
        const centre = top + el.offsetHeight / 2;
        next.push({ id, accent, fraction: Math.min(1, Math.max(0, centre / docHeight)) });
      });
      setStations(next);
    };
    measure();
    // Re-measure after late content (images, 3D) settles.
    const t = setTimeout(measure, 1200);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, [eraAccents]);

  // Fire a transient burst when the progress dot crosses a station.
  useEffect(() => {
    if (reducedMotion || stations.length === 0) return;
    const unsub = scrollYProgress.on("change", (v) => {
      let idx = -1;
      for (let i = 0; i < stations.length; i++) {
        if (Math.abs(v - stations[i].fraction) < 0.012) {
          idx = i;
          break;
        }
      }
      if (idx !== -1 && idx !== lastNodeRef.current) {
        lastNodeRef.current = idx;
        const s = stations[idx];
        setBurst({ key: Date.now(), accent: s.accent, fraction: s.fraction });
        if (burstTimer.current) clearTimeout(burstTimer.current);
        burstTimer.current = setTimeout(() => setBurst(null), 1200);
      }
    });
    return () => {
      unsub();
      if (burstTimer.current) clearTimeout(burstTimer.current);
    };
  }, [scrollYProgress, stations, reducedMotion]);

  const dotY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="fixed left-6 md:left-10 top-0 bottom-0 z-30 hidden md:flex items-center pointer-events-none">
      {/* The straight spine keeps progress legible; the companion helix makes
          scrolling feel like descending through one continuous biological thread. */}
      <div className="relative h-[70vh] w-16 -ml-8">
        {!reducedMotion && (
          <motion.svg
            aria-hidden
            className="absolute inset-y-0 left-1/2 h-full w-16 -translate-x-1/2 overflow-visible"
            viewBox="0 0 64 1000"
            preserveAspectRatio="none"
            style={{ opacity: 0.62 }}
          >
            <defs>
              <linearGradient id="thread-helix-glow" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor={currentAccent} stopOpacity="0" />
                <stop offset="16%" stopColor={currentAccent} stopOpacity="0.28" />
                <stop offset="50%" stopColor={currentAccent} stopOpacity="0.58" />
                <stop offset="84%" stopColor={currentAccent} stopOpacity="0.28" />
                <stop offset="100%" stopColor={currentAccent} stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d="M32 0 C8 82 8 168 32 250 C56 332 56 418 32 500 C8 582 8 668 32 750 C56 832 56 918 32 1000"
              fill="none"
              stroke="url(#thread-helix-glow)"
              strokeWidth="1.1"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: scrollYProgress }}
            />
            <motion.path
              d="M32 0 C56 82 56 168 32 250 C8 332 8 418 32 500 C56 582 56 668 32 750 C8 832 8 918 32 1000"
              fill="none"
              stroke="url(#thread-helix-glow)"
              strokeWidth="0.8"
              strokeLinecap="round"
              strokeDasharray="2 12"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: scrollYProgress }}
            />
          </motion.svg>
        )}

        <div className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2">
          <div className="absolute inset-0 bg-parchment/5 rounded-full" />

          {/* Progress fill */}
          <motion.div
            className="absolute top-0 left-0 right-0 rounded-full origin-top"
            style={{
              scaleY: scrollYProgress,
              backgroundColor: currentAccent,
              opacity: 0.3,
              height: "100%",
            }}
          />

          {/* Era station nodes docked along the spine */}
          {stations.map((s) => (
            <EraNode
              key={s.id}
              station={s}
              scrollYProgress={scrollYProgress}
              reducedMotion={reducedMotion}
            />
          ))}

          {/* Glowing dot */}
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full"
            style={{
              top: dotY,
              backgroundColor: currentAccent,
              boxShadow: `0 0 12px ${currentAccent}60, 0 0 4px ${currentAccent}40`,
            }}
          />
        </div>

        {/* Transient particle burst at the crossed station (≤1 alive) */}
        {burst && (
          <div
            key={burst.key}
            className="absolute left-1/2 -translate-x-1/2 h-24 w-24 -ml-12"
            style={{ top: `calc(${burst.fraction * 100}% - 48px)` }}
          >
            <ParticleBurst accent={burst.accent} burst />
          </div>
        )}
      </div>
    </div>
  );
}
