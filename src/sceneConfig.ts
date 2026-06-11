import type { Theme } from "./theme";

/**
 * One grade for the whole site. Every inline panel shares the same focal
 * length and the same post-processing values so the four scenes read like
 * four photographs from one set, not four different studios.
 */
export const PANEL_FOV = 46;

/** Shared PostFX grade, per theme - softer in light mode so it never blows out. */
export function panelGrade(theme: Theme) {
  const light = theme === "light";
  return {
    bloom: light ? 0.2 : 0.45,
    bloomThreshold: light ? 0.85 : 0.6,
    vignette: light ? 0.3 : 0.5,
  };
}
