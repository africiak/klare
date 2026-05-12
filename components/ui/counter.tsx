"use client";

import { useEffect, useRef, useState } from "react";

interface CounterProps {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

export function Counter({ to, prefix = "", suffix = "", duration = 1000 }: CounterProps) {
  const [count, setCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const rafId = useRef(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || to === 0) return;

    function runAnimation() {
      if (started.current) return;
      started.current = true;

      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * to));
        if (progress < 1) {
          rafId.current = requestAnimationFrame(tick);
        }
      };
      rafId.current = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) runAnimation(); },
      { threshold: 0.1 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId.current);
      started.current = false;
    };
  }, [to, duration]);

  return <div ref={containerRef}>{prefix}{count}{suffix}</div>;
}
