import { Stage, RippleShader } from "easy-3dkit";
import { THREE_COLORS, type Theme } from "../theme";

// Full-bleed plane that ripples outward from the cursor - behind the contact CTA.
// Intensity is kept low so the CTA copy stays readable over it (a scrim in the
// CSS does the rest).
export default function RipplePanel({ theme }: { theme: Theme }) {
  const c = THREE_COLORS[theme];
  return (
    <Stage background={null} camera={{ position: [0, 0, 3], fov: 50 }}>
      <RippleShader
        colorA={c.rippleA}
        colorB={c.rippleB}
        frequency={9}
        speed={0.7}
        falloff={1.1}
        intensity={theme === "light" ? 0.35 : 0.5}
      />
    </Stage>
  );
}
