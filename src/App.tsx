import Scene from "./Scene";
import WaveGridPanel from "./scenes/WaveGridPanel";
import GalaxyPanel from "./scenes/GalaxyPanel";
import MetalPanel from "./scenes/MetalPanel";
import { useTheme } from "./theme";
import { useMediaFlags } from "./useMediaFlags";
import { usePageMotion } from "./usePageMotion";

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

export default function App() {
  const { theme, toggle } = useTheme();
  const { reducedMotion, isMobile } = useMediaFlags();

  // Inline 3D panels only run on desktop with motion allowed; the persistent
  // backdrop survives on mobile (in low-quality mode) but not reduced motion.
  const panels3d = !reducedMotion && !isMobile;
  const backdrop3d = !reducedMotion;

  usePageMotion(!reducedMotion);

  return (
    <>
      <div className="scene-bg">
        {backdrop3d && <Scene theme={theme} low={isMobile} />}
      </div>

      <nav className="nav">
        <div className="brand">
          <span className="brand-dot" />
          Nebula
        </div>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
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
            <div className="panel-3d" data-reveal>
              {panels3d ? (
                <>
                  <WaveGridPanel theme={theme} />
                  <span className="panel-tag">Move your cursor</span>
                </>
              ) : (
                <PanelPoster tag="Structure in motion" />
              )}
            </div>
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

        {/* Work */}
        <section id="work">
          <div className="split reverse">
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
            <div className="panel-3d" data-reveal>
              {panels3d ? (
                <>
                  <GalaxyPanel theme={theme} />
                  <span className="panel-tag">Nine years, one orbit</span>
                </>
              ) : (
                <PanelPoster tag="Nine years, one orbit" />
              )}
            </div>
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

        {/* Studio */}
        <section id="studio">
          <div className="split">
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
            <div className="panel-3d" data-reveal>
              {panels3d ? (
                <>
                  <MetalPanel theme={theme} />
                  <span className="panel-tag">Run your cursor across it</span>
                </>
              ) : (
                <PanelPoster tag="Material, considered" />
              )}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="cta">
          {/* {panels3d && (

              <RipplePanel theme={theme} />
            
          )} */}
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
