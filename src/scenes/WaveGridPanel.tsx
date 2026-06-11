import { Stage, ScrollAnimator, InstancedGrid, waveGrid, PostFX } from "easy-3dkit";
import { THREE_COLORS, type Theme } from "../theme";
import { PANEL_FOV, panelGrade } from "../sceneConfig";

// A cursor-reactive grid rippling like a traveling wave - sits in the
// Services panel. The waveGrid layout drives thousands of instances in one draw.
// Kept strictly neutral (no accent color) so it reads architectural, not playful.
const layout = waveGrid({
  cols: 26,
  spacing: 0.42,
  amplitude: 0.9,
  frequency: 0.5,
  speed: 1.1,
  bumpRadius: 2.2,
});

export default function WaveGridPanel({ theme }: { theme: Theme }) {
  const c = THREE_COLORS[theme];
  return (
    <Stage background={null} camera={{ position: [0, 6, 9], fov: PANEL_FOV }}>
      {/* Panels mount when scrolled near, so the rise entrance plays on arrival. */}
      <ScrollAnimator entrance="rise" entranceDuration={1.1} idle="none">
        <group rotation={[-0.15, 0, 0]}>
          <InstancedGrid
            layout={layout}
            shape="sphere"
            instanceSize={0.5}
            color={theme === "light" ? c.accent : c.formLight}
            roughness={1}
            metalness={0.2}
            wireframe
          />
        </group>
      </ScrollAnimator>
      <PostFX {...panelGrade(theme)} />
    </Stage>
  );
}
