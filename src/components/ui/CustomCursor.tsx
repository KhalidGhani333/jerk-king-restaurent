"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

const HALF = 32;

/**
 * A subtle supplementary cursor - the native OS cursor stays visible and
 * fully functional at all times; this only adds a trailing accent that
 * expands with a label near elements tagged `data-cursor="…"`.
 */
export function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { damping: 30, stiffness: 300, mass: 0.4 });
  const springY = useSpring(y, { damping: 30, stiffness: 300, mass: 0.4 });

  // Detects a real mouse (an external system) before opting into the
  // cursor UI - a legitimate effect use case, not derived React state.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (reduceMotion) return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;
    setEnabled(true);

    function handleMove(e: MouseEvent) {
      x.set(e.clientX - HALF);
      y.set(e.clientY - HALF);
      const target = (e.target as HTMLElement)?.closest("[data-cursor]");
      setLabel(target?.getAttribute("data-cursor") ?? null);
    }
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [reduceMotion, x, y]);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed left-0 top-0 z-[200] flex h-16 w-16 items-center justify-center"
    >
      <motion.div
        animate={{ width: label ? 64 : 8, height: label ? 64 : 8 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-full bg-cream mix-blend-difference"
      />
      {label && (
        <span className="absolute font-mono text-[9px] uppercase tracking-[0.1em] text-ink">
          {label}
        </span>
      )}
    </motion.div>
  );
}
