import { Stage, ScrollAnimator, InstancedGrid, voxelSphere, PostFX } from "easy-3dkit";
import { THREE_COLORS, type Theme } from "../theme";
import { PANEL_FOV, panelGrade } from "../sceneConfig";

// A voxel sphere that deforms under the cursor and heals when it leaves - the
// Studio panel. Six people, one surface, every hand leaves a mark.
const layout = voxelSphere({
  radius: 2.1,
  rotateSpeed: 0.12,
  cursorPush: 0.9,
});

export default function StudioPanel({ theme }: { theme: Theme }) {
  const c = THREE_COLORS[theme];
  const light = theme === "light";
  return (
    <Stage background={null} camera={{ position: [0, 0, 6.5], fov: PANEL_FOV }}>
      <ScrollAnimator
        entrance="scaleIn"
        entranceDuration={1.2}
        idle="bob"
        idleSpeed={0.4}
        idleAmplitude={0.2}
      >
        <InstancedGrid
          layout={layout}
          shape="box"
          color={light ? c.formDark : c.formLight}
          emissive={c.accent}
          emissiveIntensity={light ? 0.1 : 0.22}
          roughness={0.5}
          metalness={0.3}

        />
      </ScrollAnimator>
      <PostFX {...panelGrade(theme)} />
    </Stage>
  );
}
