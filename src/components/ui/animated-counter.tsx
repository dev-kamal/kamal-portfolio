"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

type AnimatedCounterProps = {
  duration?: number;
  end: number;
  prefix?: string;
  suffix?: string;
};

export function AnimatedCounter({
  duration = 2000,
  end,
  prefix = "",
  suffix = "",
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);
  const inView = useInView(ref, { margin: "-50px", once: true });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (started.current || !inView || reduceMotion) {
      return;
    }

    started.current = true;

    const start = performance.now();
    let frame = 0;

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(eased * end));

      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frame);
  }, [duration, end, inView, reduceMotion]);

  const displayCount = reduceMotion ? end : count;

  return (
    <span className="tabular-nums" ref={ref}>
      {prefix}
      {displayCount}
      {suffix}
    </span>
  );
}
