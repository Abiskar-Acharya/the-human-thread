"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface RevealTextProps {
  text: string;
  /** Extra classes applied to the outer wrapper (set font/size/color here). */
  className?: string;
  /** Seconds before the first word starts rising. */
  delay?: number;
  /** Seconds between each word. */
  stagger?: number;
  /** Animate when scrolled into view instead of on mount. */
  whileInView?: boolean;
}

/**
 * Apple-style masked text reveal: each word sits in an overflow-hidden clip
 * and rises into place with a stagger — type emerging from a hard edge, the
 * signature move of cinematic product pages.
 */
export default function RevealText({
  text,
  className = "",
  delay = 0,
  stagger = 0.08,
  whileInView = false,
}: RevealTextProps) {
  const reducedMotion = useReducedMotion();
  const words = text.split(" ");

  if (reducedMotion) {
    return <span className={className}>{text}</span>;
  }

  const animateProps = whileInView
    ? { whileInView: "visible" as const, viewport: { once: true, margin: "-80px" } }
    : { animate: "visible" as const };

  return (
    <motion.span
      className={`inline-block ${className}`}
      initial="hidden"
      {...animateProps}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em] pr-[0.12em] -mr-[0.12em] whitespace-pre"
          aria-hidden="true"
        >
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: { y: "110%", rotate: 2.5 },
              visible: {
                y: "0%",
                rotate: 0,
                transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            {i < words.length - 1 ? word + " " : word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
