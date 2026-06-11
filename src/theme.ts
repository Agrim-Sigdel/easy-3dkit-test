import { useEffect, useState } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "nebula-theme";

function getInitialTheme(): Theme {
  const saved =
    typeof localStorage !== "undefined"
      ? (localStorage.getItem(STORAGE_KEY) as Theme | null)
      : null;
  if (saved === "light" || saved === "dark") return saved;
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: light)").matches
  ) {
    return "light";
  }
  return "dark";
}

/**
 * Theme state, persisted to localStorage and mirrored onto <html data-theme>.
 * The CSS reads the attribute; the 3D scenes read the returned `theme` value
 * (via THREE_COLORS) so canvas backgrounds and materials track the mode too.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggle = () =>
    setTheme((t) => (t === "dark" ? "light" : "dark"));

  return { theme, toggle };
}

/** Palette values the WebGL scenes need, per theme. */
export const THREE_COLORS: Record<
  Theme,
  {
    canvasBg: string;
    formLight: string; // cream-ish bright form
    formDark: string; // espresso/bark dark form
    accent: string; // bark accent
    dust: string; // particle color
    rippleA: string;
    rippleB: string;
  }
> = {
  dark: {
    canvasBg: "#000000",
    formLight: "#e1dcc9",
    formDark: "#412d15",
    accent: "#b11a74",
    dust: "#e1dcc9",
    rippleA: "#412d15",
    rippleB: "#b11a74",
  },
  light: {
    canvasBg: "#e7e3d6",
    formLight: "#1f150c",
    formDark: "#412d15",
    accent: "#b11a74",
    dust: "#412d15",
    rippleA: "#e1dcc9",
    rippleB: "#b11a74",
  },
};
