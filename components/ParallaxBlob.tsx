"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { RefObject } from "react";

type ParallaxBlobProps = {
  className?: string;
  /** Max vertical shift in px when the mapped scroll span completes. */
  range?: number;
  /** When set, scroll progress is tied to this element (recommended inside hero). */
  scrollTargetRef?: RefObject<HTMLElement | null>;
  /** Fraction of scroll progress over which the blob completes its move (smaller = snappier). */
  inputSpan?: number;
};

export function ParallaxBlob({
  className,
  range = 160,
  scrollTargetRef,
  inputSpan = 0.22,
}: ParallaxBlobProps) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll(
    scrollTargetRef
      ? {
          target: scrollTargetRef,
          offset: ["start end", "end start"],
        }
      : {},
  );

  const start = 0;
  const end = Math.min(1, inputSpan);
  const y = useTransform(
    scrollYProgress,
    [start, end],
    reduce ? [0, 0] : [0, range],
  );

  if (reduce) {
    return <div className={className} aria-hidden />;
  }

  return <motion.div className={className} style={{ y }} aria-hidden />;
}
