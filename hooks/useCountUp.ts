"use client";

import { useEffect, useRef, useState } from "react";

export interface UseCountUpOptions {
  end: number;
  start?: number;
  duration?: number;
  decimals?: number;
  threshold?: number;
  enabled?: boolean;
}

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

export function useCountUp<T extends HTMLElement = HTMLElement>({
  end,
  start = 0,
  duration = 1800,
  decimals = 0,
  threshold = 0.25,
  enabled = true
}: UseCountUpOptions) {
  const ref = useRef<T | null>(null);
  const [value, setValue] = useState<number>(start);
  const startedRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const node = ref.current;
    if (!node) return;
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setValue(end);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true;
            const startTime = performance.now();

            const tick = (now: number) => {
              const elapsed = now - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const eased = easeOutQuart(progress);
              const current = start + (end - start) * eased;
              const rounded =
                decimals > 0
                  ? Number(current.toFixed(decimals))
                  : Math.round(current);
              setValue(rounded);
              if (progress < 1) {
                rafRef.current = requestAnimationFrame(tick);
              }
            };

            rafRef.current = requestAnimationFrame(tick);
            observer.disconnect();
          }
        });
      },
      { threshold }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [end, start, duration, decimals, threshold, enabled]);

  return { ref, value };
}
