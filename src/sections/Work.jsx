import { useRef } from "react";
import { projects } from "../content";
import { gsap, prefersReducedMotion, useGsap, useMedia } from "../lib/motion";

/* Each project is a shipping container crossing open water. On wide screens the
   section pins and the containers slide past horizontally as you scroll. */

function ContainerCard({ p, i }) {
  const serial = String(100 + i * 37).padStart(3, "0");
  return (
    <article className="box" style={{ "--box": p.color }}>
      <header className="box-top">
        <span className="box-code">GSRU {p.tag} {serial}</span>
        <span className="box-iso">45G1</span>
      </header>
      <a className="box-door" href={p.live} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
        <img src={p.image} alt="" loading="lazy" />
      </a>
      <div className="box-body">
        <h3>
          <a href={p.live} target="_blank" rel="noopener noreferrer">{p.title}</a>
        </h3>
        <p>{p.summary}</p>
        <p className="box-stack">{p.stack.join(" · ")}</p>
        <div className="box-links">
          <a href={p.live} target="_blank" rel="noopener noreferrer">Live site ↗</a>
          {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer">Source ↗</a>}
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const root = useRef(null);
  const wide = useMedia("(min-width: 900px)");

  useGsap(root, () => {
    if (prefersReducedMotion() || !wide) return;
    const track = root.current.querySelector(".work-track");
    const distance = () => track.scrollWidth - window.innerWidth;

    gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: root.current,
        start: "top top",
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });
    gsap.to(".work-wake", {
      backgroundPositionY: "-600px", ease: "none",
      scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true },
    });
  }, [wide]);

  return (
    <section id="work" className="work" ref={root}>
      <div className="work-water" aria-hidden="true" />
      <div className="work-wake" aria-hidden="true" />

      <div className="work-track">
        <header className="work-head">
          <p className="eyebrow">03 · Selected work</p>
          <h2 className="display">
            {String(projects.length).padStart(2, "0")} containers<br />on board.
          </h2>
          <p>Things I've designed, built and shipped. Each one is live: open it and look around.</p>
          {wide && <p className="work-hint" aria-hidden="true">Keep scrolling →</p>}
        </header>

        {projects.map((p, i) => <ContainerCard key={p.title} p={p} i={i} />)}

        <div className="work-end" aria-hidden="true">
          <p>More in port soon.</p>
        </div>
      </div>
    </section>
  );
}
