"use client";

import { useEffect, useRef, type RefObject } from "react";
import { motion, useScroll, useTransform, useInView, useMotionValueEvent } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Fade timing for the lateral arc (spec §Level 3): 600ms, quart-out.
const EASE = [0.25, 1, 0.5, 1] as const;

interface LateralTetherProps {
  anchorA: RefObject<HTMLDivElement>;
  anchorB: RefObject<HTMLDivElement>;
  accent: string;
  opacityScale?: number;
}

/**
 * A dashed arc between two semantically related events. It only appears while
 * BOTH cards share the viewport — otherwise it stays dormant. Endpoints are
 * derived from each card's scroll transit (no per-frame getBoundingClientRect),
 * matching EventTether's analytic approach.
 */
export default function LateralTether({
  anchorA,
  anchorB,
  accent,
  opacityScale = 1,
}: LateralTetherProps) {
  const reduced = useReducedMotion();
  const pathRef = useRef<SVGPathElement>(null);

  const inA = useInView(anchorA, { margin: "0px" });
  const inB = useInView(anchorB, { margin: "0px" });
  const bothVisible = inA && inB;

  const { scrollYProgress: pA } = useScroll({ target: anchorA, offset: ["start end", "end start"] });
  const { scrollYProgress: pB } = useScroll({ target: anchorB, offset: ["start end", "end start"] });

  const geomA = useRef({ h: 360, x: 700 });
  const geomB = useRef({ h: 360, x: 700 });
  const vhRef = useRef(typeof window !== "undefined" ? window.innerHeight : 800);

  useEffect(() => {
    const measure = () => {
      vhRef.current = window.innerHeight;
      const a = anchorA.current?.getBoundingClientRect();
      const b = anchorB.current?.getBoundingClientRect();
      if (a) geomA.current = { h: a.height || 360, x: a.left + a.width / 2 };
      if (b) geomB.current = { h: b.height || 360, x: b.left + b.width / 2 };
    };
    measure();
    const roA = new ResizeObserver(measure);
    const roB = new ResizeObserver(measure);
    if (anchorA.current) roA.observe(anchorA.current);
    if (anchorB.current) roB.observe(anchorB.current);
    window.addEventListener("resize", measure);
    return () => {
      roA.disconnect();
      roB.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [anchorA, anchorB]);

  const pathD = useTransform([pA, pB], (latest) => {
    const [ap, bp] = latest as number[];
    const vh = vhRef.current;
    const ay = vh + geomA.current.h / 2 + ap * (-geomA.current.h / 2 - (vh + geomA.current.h / 2));
    const by = vh + geomB.current.h / 2 + bp * (-geomB.current.h / 2 - (vh + geomB.current.h / 2));
    const ax = geomA.current.x;
    const bx = geomB.current.x;
    const midY = (ay + by) / 2;
    // Bow the control point outward (right of the cards) so the arc reads as a
    // deliberate separate strand rather than a straight chord.
    const cpX = Math.max(ax, bx) + 34;
    return `M ${ax.toFixed(1)} ${ay.toFixed(1)} Q ${cpX.toFixed(1)} ${midY.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`;
  });

  useMotionValueEvent(pathD, "change", (d) => {
    pathRef.current?.setAttribute("d", d);
  });

  if (!bothVisible) return null;

  return (
    <svg
      className="fixed inset-0 w-full h-full pointer-events-none z-[14]"
      style={{ mixBlendMode: "screen" }}
      aria-hidden
    >
      <motion.path
        ref={pathRef}
        d={pathD.get()}
        fill="none"
        stroke={`${accent}59`}
        strokeWidth={0.5}
        strokeDasharray="2 6"
        initial={{ opacity: 0 }}
        animate={{ opacity: (reduced ? 0.2 : 0.3) * opacityScale }}
        transition={{ duration: 0.6, ease: EASE }}
      />
    </svg>
  );
}
