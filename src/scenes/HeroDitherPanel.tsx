import { Stage, InteractiveSurface, bioluminescent } from "easy-3dkit";
import { THREE_COLORS, type Theme } from "../theme";

// Full-bleed shader plane behind the hero - the section's actual backdrop.
// Each surface material reads its own param names (bioluminescent: glow,
// base, scale, breath, intensity); unknown keys are silently ignored, so
// the params below must match the active material. A CSS scrim keeps the
// H1 readable over it.
export default function HeroDitherPanel({ theme }: { theme: Theme }) {
  const c = THREE_COLORS[theme];
  const light = theme === "light";
  return (
    <Stage background={null} camera={{ position: [0, 0, 3], fov: 50 }}>
      <InteractiveSurface
        material={bioluminescent}
        size={[16, 8]}
        segments={2}
        params={{
          // The shader is additive (base + glow * intensity), so light mode
          // needs a paper-adjacent base and a low gain: the filaments read as
          // rosy veins in the paper rather than blowing out to white. Dark
          // mode keeps the full neon-on-black treatment.
          glow: light ? "#8f1660" : c.accent,
          base: light ? "#ddd5c2" : "#0d0a06",
          scale: 4,
          breath: 0.6,
          intensity: light ? 0.55 : 1.4,
        }}
      />
    </Stage>
  );
}
