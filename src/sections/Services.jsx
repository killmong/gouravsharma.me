import { useRef } from "react";
import { services } from "../content";
import { gsap, prefersReducedMotion, useGsap } from "../lib/motion";

export default function Services() {
  const root = useRef(null);

  useGsap(root, () => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(".svc-ghost", { xPercent: 8 }, {
      xPercent: -42, ease: "none",
      scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
    });
    gsap.from(".svc", {
      y: 60, autoAlpha: 0, stagger: 0.12, duration: 0.9, ease: "power3.out",
      scrollTrigger: { trigger: ".svc-grid", start: "top 80%" },
    });
  });

  return (
    <section id="services" className="services" ref={root}>
      <p className="svc-ghost" aria-hidden="true">What I build · What I build</p>

      <div className="wrap svc-head">
        <p className="eyebrow">02 · Services</p>
        <h2 className="display">
          Software that keeps<br />the work <em>moving.</em>
        </h2>
        <p className="svc-lead">
          Day to day I'm the only developer behind a US freight brokerage's CRM. The same
          habits go into every project: model the real workflow, make it fast, and make it
          hard to break.
        </p>
      </div>

      <ol className="wrap svc-grid">
        {services.map((s, i) => (
          <li key={s.title} className="svc">
            <p className="svc-num">0{i + 1}</p>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul>
              {s.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
