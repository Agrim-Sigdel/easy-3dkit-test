import { useEffect, useState } from "react";

function read(query: string): boolean {
  return typeof window !== "undefined" && window.matchMedia(query).matches;
}

/**
 * Accessibility + device flags the page uses to decide how much WebGL and
 * motion to serve.
 *
 *  - reducedMotion → every canvas becomes a static poster, GSAP is skipped.
 *  - isMobile      → only the backdrop survives (at reduced particle count);
 *                    the inline panels become posters. Phones don't get five
 *                    live GL contexts.
 */
export function useMediaFlags() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    read("(prefers-reduced-motion: reduce)")
  );
  const [isMobile, setIsMobile] = useState(() => read("(max-width: 820px)"));

  useEffect(() => {
    const subs: Array<[MediaQueryList, (e: MediaQueryListEvent) => void]> = [];
    const watch = (q: string, set: (v: boolean) => void) => {
      const mq = window.matchMedia(q);
      const fn = (e: MediaQueryListEvent) => set(e.matches);
      mq.addEventListener("change", fn);
      subs.push([mq, fn]);
    };
    watch("(prefers-reduced-motion: reduce)", setReducedMotion);
    watch("(max-width: 820px)", setIsMobile);
    return () => subs.forEach(([mq, fn]) => mq.removeEventListener("change", fn));
  }, []);

  return { reducedMotion, isMobile };
}
