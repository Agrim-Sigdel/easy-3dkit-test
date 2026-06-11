import { useMemo, useState, type ReactNode } from "react";
import {
  Stage,
  CameraRig,
  PostFX,
  InteractiveSurface,
  InstancedGrid,
  // surface shaders (all 21)
  glassmorphism,
  frostedGlass,
  iridescent,
  holographicFoil,
  brushedMetal,
  liquidBlob,
  thermalVision,
  toonCel,
  wireframeMorph,
  moire,
  fractalZoom,
  neonLineArt,
  bioluminescent,
  xrayGhost,
  rainStreaks,
  scanlines,
  dither8bit,
  kineticType,
  plasma,
  voronoiCells,
  heatHaze,
  // instance layouts
  orbitLayout,
  tunnelLayout,
  kineticRing,
  gearField,
  origamiFold,
  isometricStack,
  voronoiShatter,
  cubeSwarm,
  waveGrid,
  galaxySpiral,
  // motion objects
  MorphShape,
  PortalRing,
  MagneticGroup,
  ElasticJiggle,
  SquashStretch,
  CardFlip,
  PopupFold,
  CameraFlythrough,
  ParallaxLayers,
  OceanPlane,
  PathSpline,
  type ViewAngle,
  type ShapeName,
  type InstanceLayout,
  type SurfaceMaterial,
} from "easy-3dkit";
import { THREE_COLORS, type Theme } from "../theme";
import { panelGrade } from "../sceneConfig";

/**
 * The Craft lab - one canvas, the whole toolkit.
 *
 * Three tabs (Surfaces / Structures / Objects) cover every shader material,
 * every instance layout, and every motion component the kit ships. ONE Stage
 * is mounted regardless of how many variants exist, so the page pays for a
 * single GL context.
 *
 * The camera is driven by the kit's declarative ViewAngle API: preset buttons
 * set `view` on <CameraRig>, manual drags report back through `onViewChange`
 * (two-way binding), and any drag flips the active preset to "custom".
 */

type Palette = (typeof THREE_COLORS)[Theme];
type TabId = "surfaces" | "structures" | "objects";

const SURFACES: {
  id: string;
  label: string;
  material: SurfaceMaterial;
  params?: (c: Palette, light: boolean) => Record<string, unknown>;
}[] = [
  {
    id: "brushedMetal",
    label: "Brushed metal",
    material: brushedMetal,
    params: (c, light) => ({
      color: light ? c.formDark : c.formLight,
      tint: c.accent,
    }),
  },
  { id: "glassmorphism", label: "Glassmorphism", material: glassmorphism },
  { id: "frostedGlass", label: "Frosted glass", material: frostedGlass },
  { id: "iridescent", label: "Iridescent", material: iridescent },
  { id: "holographicFoil", label: "Holographic foil", material: holographicFoil },
  { id: "liquidBlob", label: "Liquid blob", material: liquidBlob },
  { id: "wireframeMorph", label: "Wireframe morph", material: wireframeMorph },
  { id: "moire", label: "Moiré", material: moire },
  { id: "fractalZoom", label: "Fractal zoom", material: fractalZoom },
  { id: "neonLineArt", label: "Neon line art", material: neonLineArt },
  { id: "bioluminescent", label: "Bioluminescent", material: bioluminescent },
  { id: "plasma", label: "Plasma", material: plasma },
  { id: "voronoiCells", label: "Voronoi cells", material: voronoiCells },
  { id: "heatHaze", label: "Heat haze", material: heatHaze },
  { id: "thermalVision", label: "Thermal vision", material: thermalVision },
  { id: "xrayGhost", label: "X-ray ghost", material: xrayGhost },
  { id: "toonCel", label: "Toon cel", material: toonCel },
  { id: "rainStreaks", label: "Rain streaks", material: rainStreaks },
  { id: "scanlines", label: "Scanlines", material: scanlines },
  { id: "dither8bit", label: "8-bit dither", material: dither8bit },
  { id: "kineticType", label: "Kinetic type", material: kineticType },
];

// Factory options are left at the library's tuned defaults on purpose - each
// layout ships framed for a readable default scene; the orbit camera covers
// the rest.
const STRUCTURES: {
  id: string;
  label: string;
  shape: ShapeName;
  make: () => InstanceLayout;
  view: ViewAngle;
}[] = [
  {
    id: "orbit",
    label: "Orbit shells",
    shape: "octahedron",
    make: () => orbitLayout(),
    view: { azimuth: 28, elevation: 16, distance: 9 },
  },
  {
    id: "tunnel",
    label: "Tunnel",
    shape: "box",
    make: () => tunnelLayout(),
    view: { azimuth: 0, elevation: 0, distance: 6 },
  },
  {
    id: "kineticRing",
    label: "Kinetic ring",
    shape: "box",
    make: () => kineticRing(),
    view: { azimuth: 24, elevation: 18, distance: 8 },
  },
  {
    id: "gearField",
    label: "Gear field",
    shape: "cylinder",
    make: () => gearField(),
    view: { azimuth: 0, elevation: 8, distance: 10 },
  },
  {
    id: "origamiFold",
    label: "Origami fold",
    shape: "box",
    make: () => origamiFold(),
    view: { azimuth: 10, elevation: 30, distance: 9 },
  },
  {
    id: "isometricStack",
    label: "Isometric stack",
    shape: "box",
    make: () => isometricStack(),
    view: { azimuth: 45, elevation: 35, distance: 11 },
  },
  {
    id: "voronoiShatter",
    label: "Voronoi shatter",
    shape: "tetrahedron",
    make: () => voronoiShatter(),
    view: { azimuth: 30, elevation: 14, distance: 9 },
  },
  {
    id: "cubeSwarm",
    label: "Cube swarm",
    shape: "box",
    make: () => cubeSwarm(),
    view: { azimuth: 20, elevation: 10, distance: 9 },
  },
  {
    id: "waveGrid",
    label: "Wave grid",
    shape: "sphere",
    make: () => waveGrid(),
    view: { azimuth: 0, elevation: 38, distance: 11 },
  },
  {
    id: "galaxySpiral",
    label: "Galaxy spiral",
    shape: "octahedron",
    make: () => galaxySpiral(),
    view: { azimuth: 0, elevation: 48, distance: 10 },
  },
];

const OBJECTS: {
  id: string;
  label: string;
  view: ViewAngle;
  render: (c: Palette, light: boolean) => ReactNode;
}[] = [
  {
    id: "morphShape",
    label: "Morph shape",
    view: { azimuth: 18, elevation: 10, distance: 5 },
    render: (c) => <MorphShape color={c.accent} size={1.3} segments={42} speed={0.7} />,
  },
  {
    id: "portalRing",
    label: "Portal ring",
    view: { azimuth: 12, elevation: 6, distance: 7 },
    render: (c) => <PortalRing color={c.accent} radius={1.7} particleCount={600} />,
  },
  {
    id: "magneticGroup",
    label: "Magnetic group",
    view: { azimuth: 0, elevation: 0, distance: 7 },
    render: (c, light) => (
      <MagneticGroup
        color={light ? c.formDark : c.formLight}
        count={8}
        spread={2.4}
        strength={1.2}
      />
    ),
  },
  {
    id: "elasticJiggle",
    label: "Elastic jiggle",
    view: { azimuth: 14, elevation: 8, distance: 6 },
    render: (c) => <ElasticJiggle color={c.accent} count={4} />,
  },
  {
    id: "squashStretch",
    label: "Squash & stretch",
    view: { azimuth: 0, elevation: 6, distance: 9 },
    render: (c, light) => (
      <SquashStretch color={light ? c.formDark : c.formLight} count={5} />
    ),
  },
  {
    id: "cardFlip",
    label: "Card flip",
    view: { azimuth: 0, elevation: 8, distance: 7 },
    render: (c) => <CardFlip color={c.accent} count={3} />,
  },
  {
    id: "popupFold",
    label: "Popup fold",
    view: { azimuth: 16, elevation: 22, distance: 7 },
    render: (c, light) => <PopupFold color={light ? c.formDark : c.formLight} />,
  },
  {
    id: "cameraFlythrough",
    label: "Camera flythrough",
    view: { azimuth: 0, elevation: 0, distance: 7 },
    render: (c) => <CameraFlythrough color={c.accent} />,
  },
  {
    id: "parallaxLayers",
    label: "Parallax layers",
    view: { azimuth: 0, elevation: 0, distance: 8 },
    render: (c, light) => (
      <ParallaxLayers color={light ? c.formDark : c.formLight} />
    ),
  },
  {
    id: "oceanPlane",
    label: "Ocean plane",
    view: { azimuth: 0, elevation: 24, distance: 9 },
    render: (c, light) => (
      <OceanPlane
        color={light ? "#b9b29a" : "#171008"}
        crestColor={c.accent}
        size={22}
        segments={110}
      />
    ),
  },
  {
    id: "pathSpline",
    label: "Path spline",
    view: { azimuth: 10, elevation: 8, distance: 7 },
    render: (c) => (
      <PathSpline color={c.accent} size={0.26} ghostCount={18} frequencies={[3, 4, 5]} />
    ),
  },
];

const SURFACE_VIEW: ViewAngle = { azimuth: 0, elevation: 0, distance: 4.4 };

const VIEW_PRESETS: { id: string; label: string; view: ViewAngle }[] = [
  { id: "front", label: "Front", view: { azimuth: 0, elevation: 0, distance: 7 } },
  { id: "quarter", label: "¾ view", view: { azimuth: 32, elevation: 20, distance: 8 } },
  { id: "overhead", label: "Overhead", view: { azimuth: 12, elevation: 58, distance: 10 } },
];

const TABS: { id: TabId; label: string }[] = [
  { id: "surfaces", label: `Surfaces · ${SURFACES.length}` },
  { id: "structures", label: `Structures · ${STRUCTURES.length}` },
  { id: "objects", label: `Objects · ${OBJECTS.length}` },
];

export default function LabPanel({ theme }: { theme: Theme }) {
  const c = THREE_COLORS[theme];
  const light = theme === "light";

  const [tab, setTab] = useState<TabId>("surfaces");
  const [surfaceId, setSurfaceId] = useState(SURFACES[0].id);
  const [structureId, setStructureId] = useState(STRUCTURES[0].id);
  const [objectId, setObjectId] = useState(OBJECTS[0].id);
  const [view, setView] = useState<ViewAngle>(SURFACE_VIEW);
  const [preset, setPreset] = useState("home");

  const surface = SURFACES.find((s) => s.id === surfaceId)!;
  const structure = STRUCTURES.find((s) => s.id === structureId)!;
  const object = OBJECTS.find((o) => o.id === objectId)!;

  // Layouts allocate instance buffers; build only the selected one, once.
  const structureLayout = useMemo(() => structure.make(), [structure]);

  const homeView = (t: TabId, id: string): ViewAngle => {
    if (t === "surfaces") return SURFACE_VIEW;
    if (t === "structures") return STRUCTURES.find((s) => s.id === id)!.view;
    return OBJECTS.find((o) => o.id === id)!.view;
  };

  const goHome = (t: TabId, id: string) => {
    setView(homeView(t, id));
    setPreset("home");
  };

  const pick = (t: TabId, id: string) => {
    if (t === "surfaces") setSurfaceId(id);
    if (t === "structures") setStructureId(id);
    if (t === "objects") setObjectId(id);
    goHome(t, id);
  };

  const chips =
    tab === "surfaces" ? SURFACES : tab === "structures" ? STRUCTURES : OBJECTS;
  const activeId =
    tab === "surfaces" ? surfaceId : tab === "structures" ? structureId : objectId;

  return (
    <div className="lab" data-reveal>
      <div className="lab-bar">
        <div className="lab-tabs" role="tablist" aria-label="Toolkit category">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              className="lab-tab"
              onClick={() => {
                setTab(t.id);
                goHome(
                  t.id,
                  t.id === "surfaces"
                    ? surfaceId
                    : t.id === "structures"
                      ? structureId
                      : objectId
                );
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="view-presets" aria-label="Camera angle">
          <span className="view-label">Camera</span>
          {VIEW_PRESETS.map((p) => (
            <button
              key={p.id}
              className="view-btn"
              aria-pressed={preset === p.id}
              onClick={() => {
                setView(p.view);
                setPreset(p.id);
              }}
            >
              {p.label}
            </button>
          ))}
          <span className="view-hint">
            {preset === "custom" ? "custom - drag to orbit" : "drag to orbit"}
          </span>
        </div>
      </div>

      <div className="panel-3d lab-stage">
        <Stage background={null} camera={{ position: [0, 0, 6], fov: 42 }}>
          {/* Declarative viewpoint in, manual drags reported back out. */}
          <CameraRig
            zoom
            damping={0.1}
            minDistance={2.5}
            maxDistance={18}
            view={view}
            onViewChange={(v) => {
              setView(v);
              setPreset("custom");
            }}
          />

          {tab === "surfaces" && (
            <InteractiveSurface
              key={surface.id}
              material={surface.material}
              size={[6.2, 3.6]}
              segments={96}
              params={surface.params?.(c, light)}
            />
          )}

          {tab === "structures" && (
            <InstancedGrid
              key={structure.id}
              layout={structureLayout}
              shape={structure.shape}
              color={light ? c.formDark : c.formLight}
              emissive={c.accent}
              emissiveIntensity={light ? 0.12 : 0.25}
              roughness={0.5}
              metalness={0.3}
            />
          )}

          {tab === "objects" && (
            <group key={object.id}>{object.render(c, light)}</group>
          )}

          <PostFX {...panelGrade(theme)} />
        </Stage>
        <span className="panel-tag">Live - everything here ships in the kit</span>
      </div>

      <div className="lab-chips" role="group" aria-label="Toolkit variant">
        {chips.map((v) => (
          <button
            key={v.id}
            className="chip"
            aria-pressed={v.id === activeId}
            onClick={() => pick(tab, v.id)}
          >
            {v.label}
          </button>
        ))}
      </div>
    </div>
  );
}
