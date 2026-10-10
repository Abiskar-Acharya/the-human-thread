"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useVelocity,
  useSpring,
  useInView,
  useMotionValueEvent,
} from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useTetherAnimation, tetherVisual } from "@/hooks/useTetherAnimation";

// Spine attach point — matches ProgressThread's bar centre (fixed left-10, the
// 2px bar sits at ~40px from the viewport edge on desktop).
const SPINE_X = 40;

// Agency easing curves (see top-design animation-patterns).
const EASE_CAST = [0.16, 1, 0.3, 1] as const; // expo-out
const EASE_RETRACT = [0.7, 0, 0.84, 0] as const; // expo-in
const EASE_GLOW = [0.25, 1, 0.5, 1] as const; // quart-out

interface EventTetherProps {
  /** Untransformed row wrapper — its scroll transit and rest slot drive the tether. */
  anchorRef: RefObject<HTMLDivElement>;
  accent: string;
  index: number;
  isExpanded: boolean;
  isHovered: boolean;
  /** Responsive/degraded opacity multiplier (1 = full). */
  opacityScale?: number;
}

export default function EventTether({
  anchorRef,
  accent,
  index,
  isExpanded,
  isHovered,
  opacityScale = 1,
}: EventTetherProps) {
  const reduced = useReducedMotion();
  const pathRef = useRef<SVGPathElement>(null);

  const inView = useInView(anchorRef, { margin: "200px 0px" });

  // Card transit through the viewport (0 as its top hits the bottom edge, 1 as
  // its bottom leaves the top edge) — used to derive the card's viewport Y
  // analytically, with no per-scroll getBoundingClientRect.
  const { scrollYProgress } = useScroll({
    target: anchorRef,
    offset: ["start end", "end start"],
  });

  // Smoothed scroll velocity → control-point "fishing line" drag.
  const { scrollY } = useScroll();
  const rawVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(rawVelocity, { stiffness: 280, damping: 50, mass: 0.4 });
  const controlOffset = useTransform(
    smoothVelocity,
    [-2500, 0, 2500],
    reduced ? [0, 0, 0] : [-40, 0, 40]
  );

  // State machine — the smoothed velocity is watched per frame, but we only
  // re-render (and only feed the machine) when it crosses the tension threshold.
  const [highVelocity, setHighVelocity] = useState(false);
  const highVelRef = useRef(false);
  useMotionValueEvent(smoothVelocity, "change", (v) => {
    const hv = Math.abs(v) > 800;
    if (hv !== highVelRef.current) {
      highVelRef.current = hv;
      setHighVelocity(hv);
    }
  });
  const state = useTetherAnimation({ inView, isExpanded, isHovered, highVelocity });
  const visual = tetherVisual(state);

  // Stable geometry (card height + rest-slot centre X) measured on size/resize
  // only — ResizeObserver fires on size, and we read left/width there, never in
  // the scroll path.
  const hRef = useRef(360);
  const vhRef = useRef(typeof window !== "undefined" ? window.innerHeight : 800);
  const cardXRef = useRef(typeof window !== "undefined" ? window.innerWidth * 0.62 : 700);
  const tightRef = useRef(visual.tightness);
  tightRef.current = reduced ? 0.1 : visual.tightness;

  useEffect(() => {
    const el = anchorRef.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      hRef.current = r.height || 360;
      vhRef.current = window.innerHeight;
      // Rest-slot centre: the wrapper is untransformed, so its centre is stable.
      cardXRef.current = r.left + r.width / 2;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [anchorRef]);

  // The path geometry as a derived MotionValue — recomputed each scroll frame,
  // written imperatively to the DOM so it never triggers a React render.
  const pathD = useTransform([scrollYProgress, controlOffset], (latest) => {
    const [p, off] = latest as number[];
    const vh = vhRef.current;
    const h = hRef.current;
    const cx = cardXRef.current;
    const tight = tightRef.current;
    // Lerp the card centre from just below the viewport to just above it.
    const y = vh + h / 2 + p * (-h / 2 - (vh + h / 2));
    // Tight (highlighted) → control point hugs the straight line; loose →
    // bows upward off the spine.
    const cpX = SPINE_X + 60 + off + tight * (cx - SPINE_X) * 0.25;
    const cpY = y - 10 - (1 - tight) * 40;
    return `M ${SPINE_X} ${y} Q ${cpX.toFixed(1)} ${cpY.toFixed(1)} ${cx.toFixed(1)} ${y.toFixed(1)}`;
  });

  useMotionValueEvent(pathD, "change", (d) => {
    pathRef.current?.setAttribute("d", d);
  });
  // Keep the path correct on state-only changes (tightness) without a scroll.
  useEffect(() => {
    pathRef.current?.setAttribute("d", pathD.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  if (reduced) {
    // Static, minimal: a faint fixed-weight line that still points at the card.
    if (!inView) return null;
    return (
      <svg className="fixed inset-0 w-full h-full pointer-events-none z-[15]" aria-hidden>
        <path
          ref={pathRef}
          d={pathD.get()}
          fill="none"
          stroke={`${accent}4D`}
          strokeWidth={0.5}
          style={{ opacity: 0.3 * opacityScale }}
        />
      </svg>
    );
  }

  if (state === "dormant") return null;

  const ease = state === "retracting" ? EASE_RETRACT : state === "casting" ? EASE_CAST : EASE_GLOW;
  const duration = state === "retracting" ? 0.5 : state === "casting" ? 0.8 : 0.4;
  const color = visual.glow ? `${accent}B3` : `${accent}40`;

  return (
    <svg
      className="fixed inset-0 w-full h-full pointer-events-none z-[15]"
      style={{ mixBlendMode: "screen" }}
      aria-hidden
    >
      <motion.path
        ref={pathRef}
        d={pathD.get()}
        fill="none"
        stroke={color}
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: state === "retracting" ? 0 : 1,
          opacity: visual.opacity * opacityScale,
          strokeWidth: visual.strokeWidth,
        }}
        transition={{
          pathLength: {
            duration,
            ease,
            delay: state === "casting" ? index * 0.06 : 0,
          },
          opacity: { duration, ease, delay: state === "casting" ? index * 0.06 + 0.2 : 0 },
          strokeWidth: { duration: 0.4, ease: EASE_GLOW },
        }}
        style={{
          filter: visual.glow ? `drop-shadow(0 0 4px ${accent}66)` : "none",
        }}
      />
    </svg>
  );
}
