# Nebula Studio - Senior UI/UX + 3D Design Review

**Reviewer brief:** Acting as a senior UI/UX & 3D designer auditing the *Nebula* design-studio site built on `easy-3dkit` (R3F + three.js + GSAP). Goal: make it read as a **premium** UI/UX studio, with a deliberate 3D system rather than random material showcases.

**Scope reviewed:** `src/App.tsx`, `src/Scene.tsx`, `src/theme.ts`, `src/index.css`, the four panels in `src/scenes/`, and the full `easy-3dkit` public surface (`node_modules/easy-3dkit/dist/index.d.ts`).

---

## 0. Verdict & scores

| Dimension | Score | One-line |
|---|---:|---|
| Visual craft / typography | **6.5 / 10** | Good restraint, but the headline font never actually loads. |
| Color & theming | **7.5 / 10** | Strong earthy palette + dual theme; the neon `#b11a74` fights the earth tones. |
| 3D art direction | **6 / 10** | Tech is impressive; the pieces don't yet tell *one* story. |
| 3D ↔ UI integration | **5.5 / 10** | Each panel is its own isolated `<Stage>` island - no shared light/scroll language. |
| Motion design | **6 / 10** | Nice idle motion; GSAP is in the stack but barely used for *UI* reveals. |
| Performance / mobile | **5 / 10** | 5 live WebGL contexts, no reduced-motion path, no mobile downgrade. |
| Content / copy | **8.5 / 10** | Genuinely well-written, confident, studio-grade. |
| **Overall** | **6.4 / 10** | **A strong, tasteful base that is one focused pass away from "premium".** |

> The bones are good. What separates this from a top-tier studio site is **cohesion and discipline**, not more effects. Below I go section-by-section with exact `easy-3dkit` components to use, then list the concrete fixes ranked by impact.

---

## 1. What the 3D kit already gave you vs. what you built yourself

Keeping the brief's request to **attribute** clearly.

### Provided by `easy-3dkit` (used as-is)
| Where | Kit primitive used | Notes |
|---|---|---|
| Global backdrop (`Scene.tsx`) | `Stage`, `CameraRig`, `ParticleField`, `ScrollScene`, `FloatingObject`, `PathSpline`, `MagneticGroup`, `PostFX` | The whole persistent scene is kit components composed together. Good. |
| Services panel | `Stage` + `InstancedGrid` + `waveGrid` layout | One draw call, cursor-reactive. Kit did the heavy lifting. |
| Work panel | `Stage` + `InstancedGrid` + `galaxySpiral` + `PostFX` | 4000 instanced points, kit-driven. |
| Studio panel | `Stage` + `InteractiveSurface` + `brushedMetal` material | Shader material is 100% kit. |
| Contact panel | `Stage` + `RippleShader` | Full-bleed cursor ripple, kit. |
| Theming hook | `useTheme` (yours) → feeds kit color props | Custom. |

### Done by you (not the kit)
- **All DOM/UX**: layout, nav, type scale, grid system, cards, work list, stats, CTA, footer, hover states - entirely your CSS in `index.css`. The kit is visuals-only; **none** of the actual UI/UX is from it.
- **Theme system**: `theme.ts` light/dark tokens + `THREE_COLORS` bridge that pipes palette into the WebGL props. This is the smartest custom piece - it's what lets the 3D track the UI mode.
- **Art direction / composition**: which shape sits where, palette choices, the earthy + neon brand.

### What the kit did *not* give you (and you'll need to add yourself)
- **GSAP UI choreography** - kit uses GSAP internally for 3D, but your *DOM* has zero scroll-reveal/stagger. (See §3.)
- **A single shared 3D stage** - kit supports it; you chose 5 separate `<Stage>`s. (See §4, the biggest fix.)
- **Reduced-motion / mobile fallbacks** - not kit's job; yours to add.

---

## 2. Section-by-section: what 3D to use (no random materials)

The rule for a *premium UI/UX studio*: **3D supports the narrative; it never shows off.** Pick a tight vocabulary - **glass, brushed metal, soft instanced fields, ripple** - and refuse the loud ones (`plasma`, `thermalVision`, `xrayGhost`, `scanlines`, `dither8bit`, `moire`, `fractalZoom`, `heatHaze`). Those scream "demo", not "studio".

| Section | Keep / Change | Recommended kit piece | Why |
|---|---|---|---|
| **Hero / backdrop** | Keep, refine | `ParticleField` + `ScrollScene`+`FloatingObject` + `PostFX` | Right call. Reduce to **2–3** floating forms, drop the `MagneticGroup` *and* `PathSpline` running simultaneously - too many independent motions competing. Keep **one** signature accent motion (the `PathSpline` mote is the more elegant one). |
| **Services** | Change material intent | `InstancedGrid` + `waveGrid` - **keep**, but recolor | Wave grid is perfect for "system / structure". Lose the neon; render it in `cream`/`bark` only so it reads architectural, not playful. |
| **Work** | Keep concept | `InstancedGrid` + `galaxySpiral` | Good metaphor ("nine years, one orbit"). Lower `emissiveIntensity` in dark mode - currently it blooms into a sci-fi look that clashes with the editorial tone. |
| **Studio** | **Keep - this is your hero material** | `InteractiveSurface` + `brushedMetal` | Brushed metal = craft, premium, restraint. This is the single most "studio" surface in the kit. Consider promoting it to the hero. Alternative premium options if you want softer: `frostedGlass` or `iridescent` (subtle). |
| **Contact CTA** | Keep, soften | `RippleShader` | Works as a "reach out / send a signal" metaphor. Drop `intensity` ~30% so text contrast holds (accessibility - see §5). |
| **Selected-work rows (NEW)** | Add | `CardFlip` *or* `PortalRing` on hover | Right now work rows are pure CSS. A small kit `CardFlip` preview per project on hover would feel premium and justify the 3D budget. |

### Materials to explicitly AVOID for this brand
`plasma`, `thermalVision`, `xrayGhost`, `scanlines`, `dither8bit`, `moire`, `fractalZoom`, `heatHaze`, `voronoiCells`, `kineticType`, `neonLineArt`. They're well-made but read as **gamer / cyberpunk / retro**, the opposite of a calm UI/UX studio.

### Premium-safe palette of effects (your allowed set)
`glassmorphism`, `frostedGlass`, `iridescent` (low intensity), `brushedMetal`, `holographicFoil` (sparingly, one accent only) - plus the structural layouts `waveGrid`, `galaxySpiral`, `orbitLayout`, `isometricStack`.

---

## 3. Motion: GSAP is in your stack and underused

You ship `gsap@3.15` but the **DOM has no entrance choreography**. A premium studio site lives or dies on scroll reveals.

**Add (yours to write, kit won't do DOM):**
1. **Scroll-reveal stagger** on `.card`, `.work-row`, `.stat` - `gsap.from(..., { y: 24, opacity: 0, stagger: 0.08, scrollTrigger })`. This alone moves perceived quality up a full point.
2. **Hero headline** - a clip-reveal or per-word `y` stagger on load. Right now the `<h1>` just appears.
3. **Pin the Studio section** and let `brushedMetal` rotate as you scroll past it (drive via `useScrollProgress` from the kit - it exposes `0→1` page progress).
4. **Magnetic CTA buttons** - small GSAP cursor-follow on `.btn-primary`. Cheap, very "premium agency".

> Note: GSAP `ScrollTrigger` is a separate plugin import - confirm it's available or add it.

---

## 4. The biggest architectural issue: 5 separate WebGL contexts

Right now you mount **five independent `<Stage>` canvases** (backdrop + 4 panels). Problems:
- **Performance:** browsers cap live WebGL contexts (~8–16); you're burning 5 and the GPU never shares state. On a mid laptop this will jank.
- **Art direction:** each `<Stage>` has its *own* lights, camera, fog and post-processing. That's *why* the site feels like "a gallery of effects" rather than one world - there is no shared lighting language.
- **Theme flashes:** five canvases re-initializing on theme toggle.

**Two paths (pick one):**

**A - Cohesion play (recommended for premium):** Keep the panels as separate inline canvases (they're conceptually distinct), but **unify their look**: same `fov`, same light rig, same neutral PostFX grade, same camera height feel. Make them feel like four photographs from one set, not four different studios.

**B - Performance play:** Collapse to **one** persistent `<Stage>` and use `ScrollScene` / scroll progress to swap what's *in frame* as you move down the page - one orbit of forms that morphs from wave → galaxy → metal. Harder, but this is what the top 1% of these sites do. The kit's `ScrollScene` + `useScrollProgress` + `MorphShape` exist precisely for this.

Either way: **add a single source of truth for camera FOV + light intensity + PostFX** so all scenes share a grade.

---

## 5. Accessibility & robustness (currently the weakest area)

1. **🔴 The headline font never loads.** `index.css` sets `font-family: "Inter", …` but `index.html` has **no `<link>` to Inter and no `@font-face`**. The whole site is silently falling back to `system-ui`. For a studio claiming craft, this is the #1 fix. → Add the Inter (and an editorial serif for the italic `<em>` accents - e.g. *Newsreader*/*Fraunces*) via `<link>` or self-hosted `@font-face`.
2. **🔴 No `prefers-reduced-motion` path.** Five animated WebGL scenes with zero opt-out is an accessibility fail. Gate the heavy scenes / GSAP behind `@media (prefers-reduced-motion: reduce)` and render a static poster image instead.
3. **🟠 Ripple contrast.** White/cream CTA text over a moving `RippleShader` at `intensity 0.7` will dip below WCAG AA on some frames. Lower intensity + add a subtle radial scrim behind the text.
4. **🟠 No mobile 3D downgrade.** On phones, drop to 1–2 scenes max (e.g. backdrop + one hero), or static posters. `ParticleField count={1100}` + `galaxySpiral count={4000}` + a wave grid on a phone GPU is rough.
5. **🟠 Focus states.** `.work-row` and cards are `cursor:pointer` but aren't real links/buttons and have no `:focus-visible`. Keyboard users get nothing.
6. **🟡 Gradient text legibility.** `.hero h1 em` uses `cream→neon` clip; in **light mode** cream-on-paper is nearly invisible at the start of the gradient. Re-tune the light-mode gradient stops.

---

## 6. Visual / brand polish

- **The neon `#b11a74` is doing too many jobs** - brand dot, gradient text, emissive, ripple, button glow, work-row marker. Pick **2 places** for it (e.g. brand dot + one accent) and let the earth tones carry the rest. Scarcity makes an accent feel expensive.
- **Type pairing:** the italic `<em>` accents beg for a real **serif** (Fraunces/Newsreader). Sans-only "considered/proud/question" italics read generic. This is the cheapest premium upgrade after fixing the font load.
- **Border-radius is inconsistent:** `2px` buttons, `4px` panels, `50%` dots. Pick a system (e.g. `2px` everywhere for an editorial feel, or commit to soft `12px`). Mixed radii read unintentional.
- **Vertical rhythm:** `clamp(90px,16vh,200px)` section padding is generous (good) but the hero→services jump is abrupt - add a quiet transitional element (a thin rule, a section index "01 / 04").
- **Panel tags** (`Move your cursor`, `Brushed metal · live shader`) - "live shader" leaks implementation. A studio shows the magic, not the plumbing. Rename to outcome language.

---

## 7. Prioritized fix list (do in this order)

### P0 - Ship-blockers (do today)
- [ ] **Load Inter + a serif for italics.** Add `<link>`/`@font-face`. (One line of HTML; biggest visible jump.)
- [ ] **Add `prefers-reduced-motion`** → static posters for all 5 scenes.
- [ ] **Mobile 3D downgrade** → ≤2 canvases or posters under 820px.

### P1 - Premium leap (this week)
- [ ] **Unify the 3D grade** across all panels (shared FOV / lights / PostFX) - §4 path A.
- [ ] **Add GSAP scroll-reveals** (cards, work rows, stats, hero headline) - §3.
- [ ] **Restrain the neon** to 2 uses; recolor wave grid to neutral.
- [ ] **Fix light-mode gradient text** legibility.

### P2 - Craft details
- [ ] Real `<a>`/`<button>` + `:focus-visible` on work rows & cards.
- [ ] `CardFlip` (kit) hover preview on work rows.
- [ ] Lower `galaxySpiral` emissive + `RippleShader` intensity; add CTA text scrim.
- [ ] Normalize border-radius; rename leaky panel tags.

### P3 - Aspirational (the 1% move)
- [ ] Collapse to **one persistent `<Stage>`** that morphs through sections via `ScrollScene` + `useScrollProgress` + `MorphShape` - §4 path B.

---

## 8. Final note

You have a tasteful base and you used the kit the way it's meant to be used - composition, not copy-paste. The gap to "premium" is **discipline**: one font system that actually loads, one shared 3D grade, one restrained accent, and GSAP doing the entrance choreography it's already installed for. Fix P0+P1 and this jumps from **6.4 → ~8.5**.
