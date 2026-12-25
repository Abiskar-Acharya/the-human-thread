"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { triggerHaptic } from "@/lib/haptics";
import { jumpToEvent, openEraIntro } from "@/lib/thread-store";
import { clamp01, getStageProgress, STAGES } from "@/lib/cinema/stages";
import { createCinemaRuntime, type Vec3 } from "@/lib/cinema/cinema-state";
import Overlay from "./Overlay";
import EraChips from "./EraChips";

const FilmCanvas = dynamic(() => import("./FilmCanvas"), {
  ssr: false,
  loading: () => <div className="cin-loading" aria-hidden />,
});

function detectWebGL(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false });
    if (!gl) return false;
    const ext = gl.getExtension("WEBGL_lose_context");
    ext?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export default function CinematicWalk() {
  const sectionRef = useRef<HTMLElement>(null);
  const runtimeRef = useRef(createCinemaRuntime(0));
  const reducedMotion = useReducedMotion();

  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [isPinned, setIsPinned] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [webglAvailable, setWebglAvailable] = useState(true);
  const [shouldLoadCanvas, setShouldLoadCanvas] = useState(false);

  const isStaticMode = reducedMotion || !webglAvailable;
  const activeStage = STAGES[activeStageIndex] ?? STAGES[0];

  // Probe WebGL availability and track mobile viewport (< 768px)
  useEffect(() => {
    setWebglAvailable(detectWebGL());
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Track tab visibility so WebGL pauses when hidden
  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Observe whether the film section is near/in the viewport (for pausing frameloop)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "200px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Lazy-load gate: Hero first paint MUST NOT request WebGLRenderer/three.js.
  // #film sits right below the 100dvh Hero, so attaching a 150% rootMargin observer at scrollY=0
  // would fire immediately. Arm the observer only after the user scrolls (>16px), lands mid-page,
  // or interacts/focuses inside #film.
  useEffect(() => {
    if (shouldLoadCanvas || !webglAvailable) return;
    const el = sectionRef.current;
    if (!el) return;

    let io: IntersectionObserver | null = null;
    let armed = false;

    const armObserver = () => {
      if (armed) return;
      armed = true;
      window.removeEventListener("scroll", onScrollArm);
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setShouldLoadCanvas(true);
            io?.disconnect();
            io = null;
          }
        },
        { rootMargin: "150% 0px" }
      );
      io.observe(el);
    };

    const onScrollArm = () => {
      if (window.scrollY > 16) {
        armObserver();
      }
    };

    if (window.scrollY > 16) {
      armObserver();
    } else {
      window.addEventListener("scroll", onScrollArm, { passive: true });
    }

    return () => {
      window.removeEventListener("scroll", onScrollArm);
      io?.disconnect();
    };
  }, [shouldLoadCanvas, webglAvailable]);

  const triggerCanvasLoad = useCallback(() => {
    setShouldLoadCanvas((prev) => (prev ? prev : true));
  }, []);

  // Bind scroll listener to compute progress [0, 1] without React re-renders per frame
  useEffect(() => {
    if (isStaticMode) {
      setIsPinned(true);
      return;
    }

    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const p = clamp01(-rect.top / scrollable);
      runtimeRef.current.targetProgress = p;
      runtimeRef.current.invalidate?.();

      const pinned = rect.top <= 12 && rect.bottom >= window.innerHeight - 12;
      setIsPinned((prev) => (prev === pinned ? prev : pinned));
      const scrolled = p > 0.035;
      setHasScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isStaticMode]);

  const handleSkipFilm = useCallback(() => {
    const el = document.getElementById("thread");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  const openEraImmediately = useCallback((eraId: number) => {
    jumpToEvent({ eraId, index: 0 });
    openEraIntro();
  }, []);

  const handleSelectEra = useCallback(
    (eraId: number, lungeWorldPos?: Vec3) => {
      triggerHaptic("tap");
      triggerCanvasLoad();
      if (!isStaticMode && lungeWorldPos && runtimeRef.current) {
        runtimeRef.current.lunge.active = true;
        runtimeRef.current.lunge.startTime = 0;
        runtimeRef.current.lunge.duration = 0.34;
        runtimeRef.current.lunge.eraId = eraId;
        runtimeRef.current.lunge.targetPos.x = lungeWorldPos.x;
        runtimeRef.current.lunge.targetPos.y = lungeWorldPos.y;
        runtimeRef.current.lunge.targetPos.z = lungeWorldPos.z;
        runtimeRef.current.lunge.completed = false;
        runtimeRef.current.invalidate?.();
        return;
      }
      openEraImmediately(eraId);
    },
    [isStaticMode, openEraImmediately, triggerCanvasLoad]
  );

  const handleLungeComplete = useCallback(
    (eraId: number) => {
      openEraImmediately(eraId);
    },
    [openEraImmediately]
  );

  const handleStageChange = useCallback((stageIndex: number) => {
    setActiveStageIndex(stageIndex);
    triggerHaptic("era");
  }, []);

  const scrubToStage = useCallback(
    (stageIndex: number) => {
      triggerCanvasLoad();
      const clamped = Math.max(0, Math.min(STAGES.length - 1, stageIndex));
      const p = getStageProgress(clamped);

      if (isStaticMode) {
        runtimeRef.current.targetProgress = p;
        runtimeRef.current.dampedProgress = p;
        runtimeRef.current.activeStageIndex = clamped;
        runtimeRef.current.invalidate?.();
        setActiveStageIndex(clamped);
        return;
      }

      const el = sectionRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      window.scrollTo({
        top: top + scrollable * p,
        behavior: "smooth",
      });
    },
    [isStaticMode, triggerCanvasLoad]
  );

  // Keyboard navigation while the film section is in view
  useEffect(() => {
    if (!inView) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        triggerHaptic("tick");
        scrubToStage(activeStageIndex + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        triggerHaptic("tick");
        scrubToStage(activeStageIndex - 1);
      } else if (e.key === "Enter" && isPinned) {
        // Let focused buttons handle their own Enter click
        if (target && (target.tagName === "BUTTON" || target.tagName === "A")) return;
        e.preventDefault();
        handleSelectEra(activeStage.eraId);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inView, isPinned, activeStageIndex, activeStage.eraId, scrubToStage, handleSelectEra]);

  const handleWebGLError = useCallback(() => {
    setWebglAvailable(false);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="film"
      aria-label="The Human Thread — interactive historical film"
      className={isStaticMode ? "cin-section cin-section-static" : "cin-section cin-runway"}
      onFocusCapture={triggerCanvasLoad}
      onPointerDownCapture={triggerCanvasLoad}
    >
      <div className={isStaticMode ? "cin-stage cin-stage-static" : "cin-stage cin-sticky"}>
        {webglAvailable ? (
          shouldLoadCanvas ? (
            <div className="cin-canvas-wrap">
              <FilmCanvas
                runtimeRef={runtimeRef}
                isActive={inView && tabVisible}
                isMobile={isMobile}
                reducedMotion={reducedMotion}
                onStageChange={handleStageChange}
                onSelectEra={handleSelectEra}
                onLungeComplete={handleLungeComplete}
                onWebGLError={handleWebGLError}
              />
            </div>
          ) : (
            /* Lightweight CSS poster backdrop shown before lazy-load gate triggers */
            <div
              className="cin-poster"
              style={{ "--cin-accent": activeStage.accent } as React.CSSProperties}
              aria-hidden
            >
              <div className="cin-poster-horizon" />
              <div className="cin-poster-thread" />
            </div>
          )
        ) : (
          /* Graceful CSS-only fallback strip when WebGL is unavailable or context lost */
          <div className="cin-fallback">
            <div
              className="cin-fallback-line"
              style={{
                background: `linear-gradient(90deg, transparent, ${activeStage.accent}, transparent)`,
              }}
              aria-hidden
            />
            <p className="cin-fallback-note font-mono">
              Interactive 3D film unavailable on this device · Select any era below
            </p>
          </div>
        )}

        {/* Cinematic grain vignette scrim */}
        <div className="cin-scrim" aria-hidden />

        {/* HTML Typography, Letterbox, Skip, Progress Rail */}
        <Overlay
          activeStageIndex={activeStageIndex}
          isPinned={isPinned}
          hasScrolled={hasScrolled}
          reducedMotion={reducedMotion}
          onJumpToStage={scrubToStage}
          onSkipFilm={handleSkipFilm}
        />

        {/* Parallel accessible era chips */}
        <EraChips
          activeStageIndex={activeStageIndex}
          onScrubStage={scrubToStage}
          onOpenEra={(eraId) => handleSelectEra(eraId)}
        />
      </div>
    </section>
  );
}
