import { useEffect, useRef, type ReactNode } from "react";
import { useScrollProgress } from "easy-3dkit";
import Scene from "./Scene";
import WaveGridPanel from "./scenes/WaveGridPanel";
import ProcessPanel from "./scenes/ProcessPanel";
import GalaxyPanel from "./scenes/GalaxyPanel";
import StudioPanel from "./scenes/StudioPanel";
import LabPanel from "./scenes/LabPanel";
import HeroDitherPanel from "./scenes/HeroDitherPanel";
import RipplePanel from "./scenes/RipplePanel";
import { useTheme } from "./theme";
import { useMediaFlags } from "./useMediaFlags";
import { usePageMotion } from "./usePageMotion";
import { useInView } from "./useInView";

const services = [
  {
    n: "01",
    t: "Research & discovery",
    d: "We sit with your users before we touch a pixel - interviews, journey maps, the unglamorous work that makes everything after it obvious.",
  },
  {
    n: "02",
    t: "Product & interface",
    d: "Flows, wireframes and finished UI, drawn with engineering in the room so what we hand over is what actually ships.",
  },
  {
    n: "03",
    t: "Design systems",
    d: "Tokenised, accessible component libraries that let every team move at the same pace without redrawing the same button.",
  },
  {
    n: "04",
    t: "Motion & 3D",
    d: "Prototypes you can feel - micro-interactions, transitions and the occasional WebGL experience when the story calls for it.",
  },
];

const processSteps = [
  {
    n: "01",
    t: "Discover",
    d: "Stakeholder interviews, analytics archaeology, support-ticket spelunking. We map what the product actually is before deciding what it should be.",
  },
  {
    n: "02",
    t: "Deconstruct",
    d: "Every flow gets pulled apart layer by layer - what earns its place goes back in, what doesn't gets cut. Most products need less, done better.",
  },
  {
    n: "03",
    t: "Design",
    d: "Explorations in the open, decisions in writing, prototypes you can hold. We show the work weekly so there's never a big reveal to be nervous about.",
  },
  {
    n: "04",
    t: "Deliver",
    d: "Tokens, components, specs and a paired handover with your engineers. Then we stick around for the first release, because that's when it gets real.",
  },
];

const work = [
  { title: "Helio Finance", meta: "Fintech - app redesign" },
  { title: "Drift Labs", meta: "SaaS - design system" },
  { title: "Aurora Health", meta: "Healthcare - 0 to 1" },
  { title: "Nova Commerce", meta: "Retail - web platform" },
];

/** Static stand-in shown when a live canvas would be wasteful or unwanted. */
function PanelPoster({ tag }: { tag: string }) {
  return (
    <div className="panel-3d panel-poster" aria-hidden="true">
      <span className="panel-tag">{tag}</span>
    </div>
  );
}

/**
 * A 3D panel slot that stays a poster until the visitor scrolls near it.
 * Canvases mount on approach, so entrances play in view and the page never
 * boots seven GL contexts up front.
 */
function LazyPanel({
  live,
  tag,
  posterTag,
  children,
}: {
  live: boolean;
  tag: string;
  posterTag: string;
  children: ReactNode;
}) {
  const { ref, inView } = useInView();
  return (
    <div className="panel-3d" data-reveal ref={ref}>
      {live && inView ? (
        <>
          {children}
          <span className="panel-tag">{tag}</span>
        </>
      ) : (
        <PanelPoster tag={posterTag} />
      )}
    </div>
  );
}

/** Thin accent bar under the nav, driven by the kit's own scroll hook. */
function ScrollProgress() {
  const progress = useScrollProgress();
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      if (bar.current)
        bar.current.style.transform = `scaleX(${progress.current})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progress]);
  return <div className="scroll-progress" ref={bar} aria-hidden="true" />;
}

export default function App() {
  const { theme, toggle } = useTheme();
  const { reducedMotion, isMobile } = useMediaFlags();

  // Inline 3D panels only run on desktop with motion allowed; the persistent
  // backdrop survives on mobile (in low-quality mode) but not reduced motion.
  const panels3d = !reducedMotion && !isMobile;
  const backdrop3d = !reducedMotion;

  usePageMotion(!reducedMotion);

  const { ref: labRef, inView: labInView } = useInView<HTMLElement>();

  return (
    <>
      <div className="scene-bg">
        {backdrop3d && <Scene theme={theme} low={isMobile} />}
      </div>

      {!reducedMotion && <ScrollProgress />}

      <nav className="nav">
        <div className="brand">
          <span className="brand-dot" />
          Nebula
        </div>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#lab">Craft</a>
          <a href="#studio">Studio</a>
        </div>
        <div className="nav-right">
          <button
            className="theme-toggle"
            onClick={toggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>
          <a className="nav-cta" href="#contact">
            Say hello
          </a>
        </div>
      </nav>

      <main className="content">
        {/* Hero */}
        <section className="hero">
          {/* dither8bit = the opening statement: a raw gradient, quantized
              into something deliberate. Cursor tilts the grid, scroll moves
              the signal. */}
          {panels3d && (
            <div className="hero-bg" aria-hidden="true">
              <HeroDitherPanel theme={theme} />
            </div>
          )}
          <div className="eyebrow">Product & interface design</div>
          <h1>
            <span className="w">Interfaces</span> <span className="w">that</span>{" "}
            <span className="w">feel</span>{" "}
            <span className="w">
              <em>considered</em>.
            </span>
          </h1>
          <p>
            Nebula is a small design studio. We help teams turn complicated
            products into things that feel calm, clear and genuinely good to use.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#contact">
              Start a project
            </a>
            <a className="btn btn-ghost" href="#work">
              See selected work
            </a>
          </div>
          <div className="scroll-hint">Scroll - the scene answers</div>
        </section>

        {/* Services */}
        <section id="services">
          <div className="split">
            <div className="section-head" data-reveal>
              <div className="eyebrow">How we help</div>
              <h2>
                One team, from the first <em>question</em> to the final detail.
              </h2>
              <p>
                We embed with you rather than throwing work over a wall. Fewer
                people, closer to the problem, owning the whole experience.
              </p>
            </div>
            {/* waveGrid = a design system: many identical parts, one input
                (your cursor) propagating through all of them in order. */}
            <LazyPanel
              live={panels3d}
              tag="One system, many parts - move your cursor"
              posterTag="One system, many parts"
            >
              <WaveGridPanel theme={theme} />
            </LazyPanel>
          </div>
          <div className="cards" data-reveal-stagger>
            {services.map((s) => (
              <div className="card" key={s.n}>
                <div className="num">{s.n}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>

          <div className="stats" data-reveal-stagger>
            <div className="stat">
              <div className="big">120+</div>
              <div className="label">Products shipped</div>
            </div>
            <div className="stat">
              <div className="big">Nine</div>
              <div className="label">Years at it</div>
            </div>
            <div className="stat">
              <div className="big">40M</div>
              <div className="label">People reached</div>
            </div>
            <div className="stat">
              <div className="big">Six</div>
              <div className="label">People on the team</div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process">
          <div className="split reverse">
            <div className="section-head" data-reveal>
              <div className="eyebrow">How it unfolds</div>
              <h2>
                Take it apart, put it back <em>better</em>.
              </h2>
              <p>
                Every engagement runs the same arc: understand the layers,
                question each one, reassemble only what earns its place. The
                panel beside this is not a metaphor we made up for the website -
                it is genuinely how we think.
              </p>
            </div>
            {/* ExplodedView = the process itself: the product separates into
                layers for examination, then settles back into one piece. */}
            <LazyPanel
              live={panels3d}
              tag="Apart, examined, back together"
              posterTag="Apart, examined, back together"
            >
              <ProcessPanel theme={theme} />
            </LazyPanel>
          </div>
          <ol className="process-steps" data-reveal-stagger>
            {processSteps.map((s) => (
              <li className="process-step" key={s.n}>
                <span className="num">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Work */}
        <section id="work">
          <div className="split">
            <div className="section-head" data-reveal>
              <div className="eyebrow">Selected work</div>
              <h2>
                A few we’re <em>proud</em> of.
              </h2>
              <p>
                Long engagements, real products, measurable change. We tend to
                stay with teams well past launch.
              </p>
            </div>
            {/* galaxySpiral = the portfolio: many projects, each its own point
                of light, held in one slow orbit around the practice. */}
            <LazyPanel
              live={panels3d}
              tag="Every project, still in orbit"
              posterTag="Every project, still in orbit"
            >
              <GalaxyPanel theme={theme} />
            </LazyPanel>
          </div>
          <div className="work-list" data-reveal-stagger>
            {work.map((w, i) => (
              <a
                className="work-row"
                key={w.title}
                href="#contact"
                aria-label={`${w.title} - ${w.meta}. Ask us about this project.`}
              >
                <span className="idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="title">{w.title}</span>
                <span className="meta">{w.meta}</span>
              </a>
            ))}
          </div>
        </section>

        {/* Craft lab */}
        <section id="lab" ref={labRef}>
          <div className="section-head lab-head" data-reveal>
            <div className="eyebrow">The toolkit</div>
            <h2>
              Craft you can <em>poke</em>.
            </h2>
            <p>
              Every scene on this page runs on easy-3dkit, the open-source 3D
              toolkit we build and maintain. This bench is live: every surface
              shader, instance layout and motion study the kit ships, on one
              canvas. Switch the camera, drag to orbit, break nothing.
            </p>
          </div>
          {panels3d && labInView ? (
            <LabPanel theme={theme} />
          ) : (
            <div className="lab" data-reveal>
              <div className="panel-3d lab-stage">
                <PanelPoster tag="The toolkit, live on desktop" />
              </div>
            </div>
          )}
        </section>

        {/* Studio */}
        <section id="studio">
          <div className="split reverse">
            <div className="section-head" data-reveal>
              <div className="eyebrow">The studio</div>
              <h2>
                Senior people, in the work - <em>not</em> a deck.
              </h2>
              <p>
                No layers of account managers, no hand-off to whoever’s free. The
                people you meet in the kickoff are the ones drawing the screens,
                right through to launch. We tend to care a little too much about
                the parts nobody is supposed to notice.
              </p>
            </div>
            {/* voxelSphere = the studio: push on the work and it gives, take
                your hand away and it recovers. Feedback without fragility. */}
            <LazyPanel
              live={panels3d}
              tag="Push on it - it gives, then recovers"
              posterTag="Push on it - it gives, then recovers"
            >
              <StudioPanel theme={theme} />
            </LazyPanel>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="cta">
        
          <div className="eyebrow" data-reveal>
            Let’s talk
          </div>
          <h2 data-reveal>
            Got something worth <em>doing right?</em>
          </h2>
          <p data-reveal>
            Tell us what you’re building. We read everything and reply within a
            couple of days - usually with a few thoughts already.
          </p>
          <div
            className="hero-actions"
            style={{ justifyContent: "center" }}
            data-reveal
          >
            <a className="btn btn-primary" href="mailto:hello@nebula.studio">
              hello@nebula.studio
            </a>
            <a className="btn btn-ghost" href="#work">
              View case studies
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="brand">
          <span className="brand-dot" />
          Nebula
        </div>
        <div>© {new Date().getFullYear()} Nebula Studio</div>
        <div className="nav-links">
          <a href="#">Twitter</a>
          <a href="#">Dribbble</a>
          <a href="#">LinkedIn</a>
        </div>
      </footer>
    </>
  );
}
