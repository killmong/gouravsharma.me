import { useRef } from "react";
import Yard, { BOX, DECK_Y, GROUND, STACK_X, TRAILER_BOX_X } from "../scene/Yard";
import { profile } from "../content";
import { gsap, prefersReducedMotion, useGsap } from "../lib/motion";

const HOOK = 14; // spreader height: container top = spreader top + HOOK

export default function Hero() {
  const root = useRef(null);
  const svg = useRef(null);

  useGsap(root, () => {
    const el = svg.current;
    const q = (n) => el.querySelector(`[data-part="${n}"]`);
    const [truck, trolley, cableL, cableR, spreader, box] =
      ["truck", "trolley", "cableL", "cableR", "spreader", "box"].map(q);
    const wheels = [...truck.querySelectorAll(".wheel")];

    const onStack = { x: STACK_X, y: GROUND - 80 - BOX.h };
    // tx: trolley x (centre), sy: spreader top, bx/by: container top-left, dx: truck offset
    const s = { tx: STACK_X + BOX.w / 2, sy: 190, bx: onStack.x, by: onStack.y, dx: 0 };

    const render = () => {
      trolley.setAttribute("transform", `translate(${s.tx} 0)`);
      spreader.setAttribute("transform", `translate(${s.tx} ${s.sy})`);
      for (const [line, off] of [[cableL, -BOX.w / 2 + 30], [cableR, BOX.w / 2 - 30]]) {
        line.setAttribute("x1", s.tx + off * 0.25);
        line.setAttribute("y1", 124);
        line.setAttribute("x2", s.tx + off);
        line.setAttribute("y2", s.sy);
      }
      box.setAttribute("transform", `translate(${s.bx} ${s.by})`);
      truck.setAttribute("transform", `translate(${s.dx} 0)`);
      const deg = (s.dx / 24) * (180 / Math.PI);
      wheels.forEach((w) => w.setAttribute("transform", `rotate(${deg} ${w.dataset.cx} ${w.dataset.cy})`));
    };
    render();

    if (prefersReducedMotion()) return;

    const engaged = onStack.y - HOOK;           // spreader resting on the container
    const high = 170;                           // carry height
    const onDeck = DECK_Y - BOX.h;              // container top when on the trailer
    const overTruck = TRAILER_BOX_X + BOX.w / 2;

    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut", duration: 1 },
      onUpdate: render,
      scrollTrigger: {
        trigger: root.current,
        start: "top top",
        end: "+=240%",
        pin: true,
        scrub: 0.7,
      },
    });

    tl.to(s, { sy: engaged })                                                     // lower the spreader
      .to(s, { sy: high, by: high + HOOK })                                       // lift
      .to(s, { tx: overTruck, bx: TRAILER_BOX_X, duration: 1.4 })                 // travel
      .to(s, { sy: onDeck - HOOK, by: onDeck })                                   // set down
      .to(s, { sy: 190, duration: 0.7 })                                          // release
      .to(s, { dx: 1100, bx: TRAILER_BOX_X + 1100, duration: 1.8, ease: "power2.in" }, "<0.2"); // drive off

    const total = tl.duration();
    tl.to(".hero-ghost", { xPercent: -38, ease: "none", duration: total }, 0)
      .to(".hero-copy", { yPercent: -18, autoAlpha: 0, duration: 1.2 }, 0.2)
      .to(".hero-hint", { autoAlpha: 0, duration: 0.4 }, 0)
      .fromTo(".hero-done", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8 }, total - 1.2);
  });

  return (
    <section id="top" className="hero" ref={root}>
      <p className="hero-ghost" aria-hidden="true">Full&#8209;stack</p>

      <div className="hero-copy wrap">
        <p className="eyebrow">Manifest 001 · {profile.location}</p>
        <h1 className="hero-name">
          <span>Gourav</span> <span>Sharma</span>
        </h1>
        <p className="hero-intro">{profile.intro}</p>
        <div className="hero-actions">
          <a className="btn btn-solid" href="#work">See my work</a>
          <a className="btn btn-line" href={`mailto:${profile.email}`}>Email me</a>
        </div>
      </div>

      <p className="hero-done wrap" aria-hidden="true">
        Loaded, sealed, <em>on the road.</em>
      </p>

      <div className="hero-stage">
        <Yard ref={svg} />
      </div>

      <p className="hero-hint" aria-hidden="true">
        <span>Scroll to load</span>
        <svg width="12" height="18" viewBox="0 0 12 18"><path d="M6 0v16M1 11l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
      </p>
    </section>
  );
}
