import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * All DOM motion for the page, in one place. The 3D scenes animate themselves
 * (easy-3dkit drives those internally); this hook choreographs the HTML:
 *
 *  - hero entrance: per-word headline rise, then supporting copy
 *  - scroll reveals: [data-reveal] fades a block in, [data-reveal-stagger]
 *    cascades a block's children (cards, work rows, stats)
 *  - magnetic primary buttons: cursor-follow on .btn-primary
 *
 * Skipped entirely when `enabled` is false (prefers-reduced-motion).
 */
export function usePageMotion(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    const ctx = gsap.context(() => {
      // --- Hero entrance -------------------------------------------------
      gsap.from(".nav", {
        y: -16,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
      });
      gsap.from(".hero .w", {
        yPercent: 70,
        opacity: 0,
        duration: 1,
        stagger: 0.07,
        ease: "power3.out",
        delay: 0.15,
      });
      gsap.from(".hero > p, .hero-actions, .scroll-hint", {
        y: 18,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
        delay: 0.55,
      });

      // --- Scroll reveals -------------------------------------------------
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
        gsap.from(group.children, {
          y: 26,
          opacity: 0,
          duration: 0.8,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: { trigger: group, start: "top 85%" },
        });
      });
    });

    // --- Magnetic primary buttons (manual listeners, cleaned up below) ----
    const cleanups: Array<() => void> = [];
    document.querySelectorAll<HTMLElement>(".btn-primary").forEach((btn) => {
      const xTo = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3" });
      const yTo = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3" });
      const move = (e: MouseEvent) => {
        const r = btn.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.22);
        yTo((e.clientY - r.top - r.height / 2) * 0.22);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      btn.addEventListener("mousemove", move);
      btn.addEventListener("mouseleave", leave);
      cleanups.push(() => {
        btn.removeEventListener("mousemove", move);
        btn.removeEventListener("mouseleave", leave);
      });
    });

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, [enabled]);
}
