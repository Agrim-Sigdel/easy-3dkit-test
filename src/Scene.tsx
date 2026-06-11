import {
  Stage,
  CameraRig,
  ScrollScene,
  FloatingObject,
  ParticleField,
  PostFX,
} from "easy-3dkit";
import { THREE_COLORS, type Theme } from "./theme";

/**
 * Persistent 3D backdrop.
 *
 * Earthy palette that adapts to the active theme: bright forms read against a
 * dark canvas in dark mode, dark forms against a warm-paper canvas in light
 * mode. Page scroll is read by <ScrollScene>, which slowly rotates and dollies
 * the floating shapes so the composition shifts as the visitor moves down.
 *
 * Deliberately restrained: three forms, fine dust, and ONE signature accent
 * motion (the PathSpline mote). `low` quality (mobile) halves the particle
 * count and skips post-processing.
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
        count={low ? 4500 : 1100}
        radius={1500}
        distribution="sphere"
        color={c.dust}
        size={0.03}
        opacity={light ? 0.35 : 0.4}
        glow={false}
        speed={0.03}
        tumble={0.25}
      />

      {/* Scroll-driven cluster - rotates + dollies as you scroll. */}
      <ScrollScene rotations={0.7} zTravel={5.5}>
        <FloatingObject
          shape="torus"
          position={[3.3, 0.7, 0]}
          scale={1.5}
          color={light ? c.accent : c.formLight}
          roughness={0.25}
          metalness={.6}
          amplitude={0.5}
          speed={1.7}
          spin={0.5}
          wireframe={true}
        />
        {/* <FloatingObject
          shape="torusKnot"
          position={[-3.5, -0.4, -1]}
          scale={0.85}
          color={c.formDark}
          roughness={0.35}
          metalness={0.55}
          amplitude={0.65}
          speed={0.55}
          spin={0.5}
        />
        <FloatingObject
          shape="octahedron"
          position={[0.5, 2.5, -2]}
          scale={0.75}
          color={c.formLight}
          wireframe
          amplitude={0.85}
          speed={1}
          spin={0.7}
        /> */}
      </ScrollScene>

      {/* The single accent motion: a bright mote tracing a Lissajous path. */}
      {/* <group position={[0, 0, -3]}>
        <PathSpline
          color={c.formLight}
          speed={.25}
          size={0.32}
          ghostCount={20}
          frequencies={[7, 8, 9]}
        />
      </group> */}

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
