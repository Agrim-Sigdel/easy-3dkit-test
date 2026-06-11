import { Stage, CameraRig, ParticleField, PostFX } from "easy-3dkit";
import { THREE_COLORS, type Theme } from "./theme";

/**
 * Persistent 3D backdrop.
 *
 * Earthy palette that adapts to the active theme. The floating forms that
 * used to live here (cone, morph, path mote) are gone - the hero now makes
 * its statement with the 8-bit dither surface instead - so the backdrop is
 * just atmosphere: fine warm dust and a gentle grade. `low` quality (mobile)
 * cuts the particle count and skips post-processing.
 */
export default function Scene({
  theme,
  low = false,
}: {
  theme: Theme;
  low?: boolean;
}) {
  const c = THREE_COLORS[theme];
  const light = theme === "light";

  return (
    <Stage
      background={c.canvasBg}
      defaultLights
      camera={{ position: [0, 0, 9], fov: 50 }}
    >
      {/* Weighty, damped camera you can nudge to reframe the shot. */}
      <CameraRig zoom damping={0.08} minDistance={6} maxDistance={14} />

      {/* Fine warm dust filling the depth of the scene. */}
      <ParticleField
        count={low ? 600 : 1400}
        radius={1500}
        distribution="disc"
        color={c.dust}
        size={0.03}
        opacity={light ? 0.35 : 0.4}
        glow={false}
        speed={0.03}
        tumble={0.25}
      />

      {/* Gentle grade - softer bloom in light mode so it doesn't blow out. */}
      {!low && (
        <PostFX
          bloom={light ? 0.15 : 0.35}
          bloomThreshold={light ? 0.85 : 0.75}
          vignette={light ? 0.35 : 0.6}
          noise={0.05}
        />
      )}
    </Stage>
  );
}
