import { Stage, InteractiveSurface, brushedMetal } from "easy-3dkit";
import { THREE_COLORS, type Theme } from "../theme";
import { PANEL_FOV } from "../sceneConfig";

// A shader-driven brushed-metal surface that catches the cursor - Studio panel.
// The most "studio" material in the kit: craft, weight, restraint.
export default function MetalPanel({ theme }: { theme: Theme }) {
  const c = THREE_COLORS[theme];
  return (
    <Stage background={null} camera={{ position: [0, 0, 3.4], fov: PANEL_FOV }}>
      <group rotation={[-0.35, 0.45, 0]}>
        <InteractiveSurface
          material={brushedMetal}
          size={[4.2, 4.2]}
          segments={64}
          params={{
            color: theme === "light" ? c.formDark : c.formLight,
            tint: c.accent,
          }}
        />
      </group>
    </Stage>
  );
}
