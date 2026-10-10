"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { LottieRefCurrentProps } from "lottie-react";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

interface LottieHeroProps {
  /** Public URL to a Lottie JSON, e.g. "/animations/era01-toumai.json". */
  path: string;
  accent: string;
  isExpanded: boolean;
  isPlaying: boolean;
  /** Render prop-less fallback (the motion archetype) when the file is absent. */
  fallback: React.ReactNode;
}

/**
 * Plays an optional Lottie animation in the card hero.
 *
 * Collapsed cards loop at 50% speed (ambient); expanded cards play at full
 * speed. If the JSON can't be loaded the derived motion archetype is shown
 * instead, so cards without a bespoke Lottie still animate.
 */
export default function LottieHero({
  path,
  isExpanded,
  isPlaying,
  fallback,
}: LottieHeroProps) {
  const [data, setData] = useState<unknown | null>(null);
  const [failed, setFailed] = useState(false);
  const lottieRef = useRef<LottieRefCurrentProps>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(path)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((json) => !cancelled && setData(json))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [path]);

  // Speed: 50% while collapsed, 100% when expanded.
  useEffect(() => {
    lottieRef.current?.setSpeed(isExpanded ? 1 : 0.5);
  }, [isExpanded, data]);

  // Pause when scrolled far from the viewport to save CPU.
  useEffect(() => {
    if (!lottieRef.current) return;
    if (isPlaying) lottieRef.current.play();
    else lottieRef.current.pause();
  }, [isPlaying, data]);

  if (failed || !data) return <>{fallback}</>;

  return (
    <div className="absolute inset-0">
      <Lottie
        lottieRef={lottieRef}
        animationData={data}
        loop
        autoplay
        rendererSettings={{ preserveAspectRatio: "xMidYMid slice" }}
        style={{
          width: "100%",
          height: "100%",
          opacity: isExpanded ? 1 : 0.85,
        }}
      />
    </div>
  );
}
