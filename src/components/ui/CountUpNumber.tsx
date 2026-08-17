"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { pad2 } from "@/lib/utils";

export function CountUpNumber({
  value,
  delay = 0,
  className,
}: {
  value: number;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  // Drives a count-up animation off viewport visibility (an external
  // observer), not off React state - a legitimate effect use case.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!isInView) return;
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.1,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [isInView, value, delay, reduceMotion]);
  /* eslint-enable react-hooks/set-state-in-effect */

  return (
    <span ref={ref} className={className}>
      {pad2(display)}
    </span>
  );
}
