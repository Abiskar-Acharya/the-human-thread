"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { setLenis } from "@/lib/smooth-scroll";

// App-wide smooth scroll layer. Lenis drives the real window scroll, so
// Framer Motion's useScroll keeps working unchanged. Disabled entirely under
// prefers-reduced-motion — scrolling stays native.
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.18,
      wheelMultiplier: 1.5,
      touchMultiplier: 1.8,
    });
    setLenis(lenis);

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      setLenis(null);
    };
  }, [reducedMotion]);

  return <>{children}</>;
}
