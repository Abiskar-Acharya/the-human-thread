"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface HelixCardProps {
  index: number;
  children: ReactNode;
}

/**
 * HelixCard — wraps an event card in a 3D double-helix / coverflow orbit.
 *
 * Each card tracks its own progress through the viewport (0 = entering from
 * the bottom, 0.5 = dead center, 1 = leaving the top). From that single value
 * we derive rotation, scale, depth, opacity and a horizontal arc. Even and odd
 * cards swing to opposite sides, weaving the DNA double-helix as you scroll.
 *
 * Text-sharpness contract: at the rest position every transform channel snaps
 * to EXACTLY zero (rotate 0 / translateZ 0 / scale 1, translate on the whole-
 * pixel grid), so the browser rasterizes the resting card 1:1 with no 3D
 * matrix and no lingering will-change layer. Mid-flight softness is the
 * orbit's own perspective; at reading position the card must be pin-sharp.
 *
 * The whole 3D layer is inert on mobile and for reduced-motion users — it
 * simply renders the card flat.
 */
export default function HelixCard({ index, children }: HelixCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  // Only orbit on desktop-sized viewports with motion allowed. Decided after
  // mount so SSR and small screens render a plain, flat card.
  useEffect(() => {
    if (reducedMotion) {
      setEnabled(false);
      return;
    }
    const mq = window.matchMedia("(min-width: 1024px)");
    setEnabled(mq.matches);
    const handler = (e: MediaQueryListEvent) => setEnabled(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [reducedMotion]);

  if (!enabled) {
    return <div ref={ref}>{children}</div>;
  }

  return (
    <HelixOrbit forwardedRef={ref} index={index}>
      {children}
    </HelixOrbit>
  );
}

// Flat reading plateau: within ±10% of dead center every orbit channel is
// EXACTLY zero (no 3D matrix at all), then a smoothstep eases back into the
// helix. A card near the middle of the viewport — where people read — is
// rasterized 1:1 on the pixel grid.
const DEAD_ZONE = 0.1;
const orbitCurve = (d: number) => {
  const a = Math.abs(d);
  if (a <= DEAD_ZONE) return 0;
  const t = (a - DEAD_ZONE) / (1 - DEAD_ZONE);
  return Math.sign(d) * t * t * (3 - 2 * t);
};

function HelixOrbit({
  forwardedRef,
  index,
  children,
}: {
  forwardedRef: React.RefObject<HTMLDivElement>;
  index: number;
  children: ReactNode;
}) {
  // Progress of THIS card across the viewport: 0 as its top hits the bottom
  // edge, 1 as its bottom leaves the top edge.
  const { scrollYProgress } = useScroll({
    target: forwardedRef,
    offset: ["start end", "end start"],
  });

  // Spring the raw progress so the orbit trails the scroll with cinematic drag.
  const progress = useSpring(scrollYProgress, {
    stiffness: 96,
    damping: 28,
    mass: 0.62,
  });

  // Signed distance from viewport center: +1 below, 0 centered, -1 above.
  const distance = useTransform(progress, [0, 0.5, 1], [1, 0, -1]);

  // Odd cards mirror the arc so the two strands weave past each other.
  const dir = index % 2 === 0 ? 1 : -1;

  const rotateY = useTransform(distance, (d) => -38 * dir * orbitCurve(d));
  const rotateX = useTransform(distance, (d) => -11 * orbitCurve(d));
  const x = useTransform(distance, (d) => 132 * dir * orbitCurve(d));
  const y = useTransform(distance, (d) => 18 * orbitCurve(d));
  // Depth dips away from the camera mid-flight and returns to EXACTLY 0 in
  // the reading zone (a resting translateZ re-rasterizes text fractionally).
  const z = useTransform(distance, (d) => -260 * Math.abs(orbitCurve(d)));
  const scale = useTransform(distance, (d) => 1 - 0.24 * Math.abs(orbitCurve(d)));
  const opacity = useTransform(distance, (d) => 1 - 0.78 * Math.abs(orbitCurve(d)));

  return (
    <div ref={forwardedRef}>
      <motion.div
        style={{
          rotateX,
          rotateY,
          x,
          y,
          scale,
          opacity,
          z,
          transformPerspective: 1200,
          backfaceVisibility: "hidden",
        }}
        className="helix-orbit-card"
      >
        {children}
      </motion.div>
    </div>
  );
}
