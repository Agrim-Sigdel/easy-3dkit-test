import { Stage, ScrollAnimator, ExplodedView, PostFX } from "easy-3dkit";
import { THREE_COLORS, type Theme } from "../theme";
import { PANEL_FOV, panelGrade } from "../sceneConfig";

// A stack of slabs that breathes apart and settles back together - the Process
// panel. The exploded-view oscillation IS the pitch: we take products apart,
// understand every layer, and reassemble them better.
export default function ProcessPanel({ theme }: { theme: Theme }) {
  const c = THREE_COLORS[theme];
  const light = theme === "light";
  return (
    <Stage
      background={null}
      camera={{ position: [3.4, 2.8, 4.6], fov: PANEL_FOV }}
    >
      <ScrollAnimator
        entrance="rise"
        entranceDuration={1.2}
        idle="sway"
        idleSpeed={0.5}
        idleAmplitude={0.35}
      >
        <ExplodedView
          color={light ? c.formDark : c.formLight}
          count={6}
          spread={1.4}
          size={2.2}
          speed={0.45}
        />
      </ScrollAnimator>
      <PostFX {...panelGrade(theme)} />
    </Stage>
  );
}
