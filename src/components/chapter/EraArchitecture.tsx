"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useTransform,
  useMotionValue,
  type MotionValue,
} from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * EraArchitecture — a signature line-art motif behind each chapter title,
 * evoking that era's built or lived environment. Pure SVG strokes in the
 * era accent at low opacity; strokes draw in once via pathLength, then hold
 * with a slow parallax drift on the chapter's scroll progress.
 *
 * Performance contract: static path data (no per-frame `d` recalculation),
 * < 30 segments per era, animated via pathLength/transform/opacity only.
 * Mount is gated by EraChapter's inView, so only the visible chapter's
 * motif exists in the DOM.
 *
 * Paths are ordered by importance: on < 768px only the first 4 render,
 * keeping the motif atmospheric instead of busy.
 */

const DRAW_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]; // expo-out

// Stroke opacity cycles through a quiet ramp so overlapping lines layer
// with depth instead of a uniform silkscreen.
const STROKE_OPACITY = [0.16, 0.11, 0.08];

/* ------------------------------------------------------------------ */
/*  Motif path data — one entry per era, viewBox 0 0 1200 600          */
/* ------------------------------------------------------------------ */
const MOTIFS: Record<number, string[]> = {
  // 01 · Deep Origins — rift-valley strata and horizon lines
  1: [
    "M0 380 C 250 360 450 400 640 385 S 1000 360 1200 380",
    "M0 432 C 200 416 500 450 750 432 S 1050 418 1200 432",
    "M180 380 L 320 296 L 520 322",
    "M0 484 C 300 470 550 496 800 482 S 1080 472 1200 484",
    "M0 530 C 400 522 800 536 1200 528",
    "M560 300 a 62 62 0 0 1 124 0",
  ],
  // 02 · Neanderthals & Early Humans — cave mouth and shelter frame
  2: [
    "M240 520 A 240 200 0 0 1 720 520",
    "M840 520 L 950 360 L 1060 520",
    "M80 520 H 1120",
    "M320 520 A 160 130 0 0 1 640 520",
    "M880 462 H 1020",
    "M462 484 q 20 -30 0 -54 q -14 22 0 54",
  ],
  // 03 · Hunter-Gatherers — constellation over campfire geometry
  3: [
    "M220 180 L 340 140 L 470 190 L 590 120 L 730 160 L 860 110",
    "M530 540 L 670 500 M530 500 L 670 540",
    "M600 506 q 26 -40 0 -76 q -22 32 0 76",
    "M100 540 H 1100",
    "M214 180 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0 M 464 190 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0 M 724 160 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0 M 584 120 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0",
    "M600 420 c 20 -24 -18 -40 6 -66",
  ],
  // 04 · Agricultural Revolution — furrowed field rows and a granary
  4: [
    "M0 430 H 1200",
    "M80 600 L 560 430 M 320 600 L 590 430",
    "M880 600 L 650 430 M 1120 600 L 680 430",
    "M860 430 V 330 H 980 V 430",
    "M850 330 L 920 272 L 990 330",
    "M905 430 v -34 a 15 15 0 0 1 30 0 v 34",
  ],
  // 05 · Ancient Civilizations — ziggurat step forms
  5: [
    "M340 520 V 460 H 860 V 520",
    "M420 460 V 400 H 780 V 460",
    "M500 400 V 340 H 700 V 400",
    "M560 340 V 296 H 640 V 340",
    "M60 520 H 1140",
    "M600 520 V 296",
  ],
  // 06 · Classical World — colonnade and pediment
  6: [
    "M320 244 L 600 152 L 880 244",
    "M340 262 H 860 M 340 282 H 860",
    "M406 300 V 520 M 434 300 V 520 M 398 296 H 442",
    "M586 300 V 520 M 614 300 V 520 M 578 296 H 622",
    "M766 300 V 520 M 794 300 V 520 M 758 296 H 802",
    "M496 300 V 520 M 524 300 V 520 M 488 296 H 532",
    "M676 300 V 520 M 704 300 V 520 M 668 296 H 712",
    "M340 540 H 860 M 320 560 H 880",
  ],
  // 07 · Medieval Era — gothic arches, crenellations, a spire
  7: [
    "M480 540 V 400 C 480 320 600 282 600 282 C 600 282 720 320 720 400 V 540",
    "M240 250 H 290 V 220 H 340 V 250 H 390 V 220 H 440 V 250 M 760 250 H 810 V 220 H 860 V 250 H 910 V 220 H 960 V 250",
    "M300 540 V 434 C 300 374 380 344 380 344 C 380 344 460 374 460 434 V 540",
    "M740 540 V 434 C 740 374 820 344 820 344 C 820 344 900 374 900 434 V 540",
    "M580 262 L 600 162 L 620 262",
    "M200 540 H 1000",
  ],
  // 08 · Early Modern Period — ship hull, masts, compass rose
  8: [
    "M300 460 Q 500 556 700 460 M 330 470 H 670",
    "M450 470 V 300 M 560 470 V 258",
    "M450 310 q 62 42 0 122 M 560 270 q 72 52 0 154",
    "M60 500 H 1140",
    "M880 220 a 90 90 0 1 0 180 0 a 90 90 0 1 0 -180 0",
    "M970 130 V 310 M 880 220 H 1060",
    "M906 156 L 1034 284 M 1034 156 L 906 284",
  ],
  // 09 · Age of Revolutions — sawtooth factory roofline and a gear
  9: [
    "M240 460 L 300 400 L 300 460 L 360 400 L 360 460 L 420 400 L 420 460 H 560",
    "M820 320 a 100 100 0 1 0 200 0 a 100 100 0 1 0 -200 0",
    "M240 460 V 540 H 700 V 460",
    "M600 460 V 330 H 630 V 460 M 660 460 V 360 H 690 V 460",
    "M920 200 V 222 M 920 418 V 440 M 800 320 H 822 M 1018 320 H 1040 M 838 238 L 854 254 M 986 386 L 1002 402 M 986 254 L 1002 238 M 838 402 L 854 386",
    "M900 320 a 20 20 0 1 0 40 0 a 20 20 0 1 0 -40 0",
    "M615 320 c 10 -18 -8 -30 6 -48 M 675 350 c 10 -18 -8 -30 6 -48",
    "M180 540 H 1020",
  ],
  // 10 · World Wars — lattice tower, signal arcs, converging beams
  10: [
    "M560 540 L 600 220 L 640 540",
    "M600 220 L 260 60 M 600 220 L 480 40 M 600 220 L 760 50 M 600 220 L 920 90",
    "M100 540 H 1100",
    "M572 460 H 628 M 580 390 H 620 M 588 320 H 612 M 594 260 H 606",
    "M540 200 a 60 60 0 0 1 120 0",
    "M880 540 L 905 360 L 930 540",
  ],
  // 11 · Cold War & Space Age — orbital rings and a launch trajectory
  11: [
    "M240 300 a 360 140 0 1 0 720 0 a 360 140 0 1 0 -720 0",
    "M180 560 Q 420 380 660 300 T 1080 160",
    "M340 300 a 260 190 0 1 0 520 0 a 260 190 0 1 0 -520 0",
    "M840 210 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0",
    "M826 196 L 812 182 M 878 196 L 892 182 M 826 248 L 812 262 M 878 248 L 892 262",
    "M300 118 h 10 M 305 113 v 10 M 520 88 h 10 M 525 83 v 10 M 940 338 h 10 M 945 333 v 10",
  ],
  // 12 · Digital Age — circuit traces around a chip
  12: [
    "M520 260 H 690 V 400 H 520 V 260",
    "M100 480 H 360 V 380 H 516",
    "M1100 400 H 900 V 300 H 694",
    "M100 420 H 300 V 300 H 470",
    "M1100 460 H 840 V 360 H 694",
    "M540 260 V 238 M 580 260 V 238 M 620 260 V 238 M 660 260 V 238 M 540 400 V 422 M 580 400 V 422 M 620 400 V 422 M 660 400 V 422",
    "M92 480 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0 M 92 420 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0 M 1092 400 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0 M 1092 460 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0",
  ],
  // 13 · Present Day — neural network lattice
  13: [
    "M372 200 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0 M 372 300 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0 M 372 400 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0",
    "M590 160 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0 M 590 260 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0 M 590 360 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0 M 590 460 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0",
    "M812 200 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0 M 812 300 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0 M 812 400 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0",
    "M392 200 L 590 160 M 392 200 L 590 260 M 392 300 L 590 260 M 392 300 L 590 360 M 392 400 L 590 360 M 392 400 L 590 460",
    "M610 160 L 812 200 M 610 260 L 812 200 M 610 260 L 812 300 M 610 360 L 812 300 M 610 360 L 812 400 M 610 460 L 812 400",
    "M576 236 a 34 34 0 1 0 68 0 a 34 34 0 1 0 -68 0",
  ],
};

interface EraArchitectureProps {
  eraId: number;
  accent: string;
  /** The chapter's (sprung) scroll progress, for the slow parallax hold. */
  progress?: MotionValue<number>;
}

export default function EraArchitecture({
  eraId,
  accent,
  progress,
}: EraArchitectureProps) {
  const reduced = useReducedMotion();

  // < 768px: only the first (most important) strokes — atmosphere, not noise.
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setCompact(mq.matches);
    const handler = (e: MediaQueryListEvent) => setCompact(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Very slow parallax drift while the chapter holds; fades with the scene.
  const still = useMotionValue(0.5);
  const source = progress ?? still;
  const y = useTransform(source, [0, 1], [36, -36]);
  const opacity = useTransform(source, [0, 0.2, 0.85, 1], [0, 1, 1, 0]);

  const paths = MOTIFS[eraId] ?? MOTIFS[1];
  const visible = compact ? paths.slice(0, 4) : paths;

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
      style={reduced ? undefined : { y, opacity }}
      aria-hidden
    >
      <svg
        viewBox="0 0 1200 600"
        fill="none"
        className="w-[min(94vw,1100px)] h-auto overflow-visible"
      >
        {visible.map((d, i) => (
          <motion.path
            key={`${eraId}-${i}`}
            d={d}
            stroke={accent}
            strokeWidth={1.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            opacity={STROKE_OPACITY[i % STROKE_OPACITY.length]}
            initial={reduced ? undefined : { pathLength: 0 }}
            whileInView={reduced ? undefined : { pathLength: 1 }}
            viewport={{ once: true }}
            transition={
              reduced
                ? undefined
                : {
                    duration: 0.9,
                    ease: DRAW_EASE,
                    delay: 0.15 + i * 0.08,
                  }
            }
          />
        ))}
      </svg>
    </motion.div>
  );
}
