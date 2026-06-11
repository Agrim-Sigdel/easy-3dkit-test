import { useEffect, useRef, useState } from "react";

/**
 * One-shot IntersectionObserver: flips to true the first time the element
 * approaches the viewport and stays true. Used to delay mounting each WebGL
 * panel until the visitor is about to see it - entrances actually play on
 * arrival, and the page never holds more live GL contexts than it needs.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(
  rootMargin = "280px"
) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { rootMargin }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [inView, rootMargin]);

  return { ref, inView };
}
