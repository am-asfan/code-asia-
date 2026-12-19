"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Start in the revealed state (above the fold), so nothing waits for JavaScript. */
  immediate?: boolean;
}

/** Plays the [data-a] entrance animations inside it once it scrolls into view. */
export function Reveal({ children, className, immediate }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.hasAttribute("data-in")) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.setAttribute("data-in", "");
        io.disconnect();
      },
      { rootMargin: "0px 0px -14% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-reveal="" data-in={immediate ? "" : undefined} className={className}>
      {children}
    </div>
  );
}
