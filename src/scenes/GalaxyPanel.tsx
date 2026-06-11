import { Stage, ScrollAnimator, InstancedGrid, galaxySpiral, PostFX } from "easy-3dkit";
import { THREE_COLORS, type Theme } from "../theme";
import { PANEL_FOV, panelGrade } from "../sceneConfig";

// A slowly winding galaxy of instanced points - sits in the Work panel.
// The glow is a warm ember (dust color), not the brand neon: editorial, not sci-fi.
const layout = galaxySpiral({
  count: 4000,
  arms: 3,
  windings: 2.4,
  radius: 5,
  speed: 0.18,
  thickness: 0.5,
});

export default function GalaxyPanel({ theme }: { theme: Theme }) {
  const c = THREE_COLORS[theme];
  const light = theme === "light";
  return (
    <Stage background={c.canvasBg} camera={{ position: [1, 4.5, 6.5], fov: PANEL_FOV }}>
      {/* The galaxy screws itself in on arrival, then its own spin takes over. */}
      <ScrollAnimator entrance="spinIn" entranceDuration={1.4} idle="none">
        <group rotation={[-0.5, 0, 0]}>
          <InstancedGrid
            layout={layout}
            shape="octahedron"
            instanceSize={0.5}
            color={light ? c.formDark : c.formLight}
            emissive={c.accent}
            emissiveIntensity={light ? 0.15 : 0.3}
          />
        </group>
      </ScrollAnimator>
      <PostFX {...panelGrade(theme)} />
    </Stage>
  );
}
