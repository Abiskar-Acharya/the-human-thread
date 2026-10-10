"use client";

import { AnimatePresence, motion } from "motion/react";
import { useUIStore } from "@/lib/store";

/**
 * Loading veil — lifts once the scene has compiled its shaders and the
 * first frame is guaranteed stall-free.
 */
export default function Loader() {
  const ready = useUIStore((s) => s.ready);

  return (
    <AnimatePresence>
      {!ready && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6"
          style={{ background: "#06060b" }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] } }}
        >
          <motion.div
            className="h-px w-40 origin-left"
            style={{ background: "linear-gradient(to right, #b8864f, #7a4ab0)" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: [0, 1, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: [0.45, 0, 0.55, 1] }}
          />
          <p className="font-heading italic text-lg text-parchment/80">The Human Thread</p>
          <p className="font-mono text-[9px] tracking-[0.4em] uppercase text-parchment-dim/60">
            Warping the loom
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
