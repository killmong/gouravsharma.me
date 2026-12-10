import { useRef } from "react";
import { experience, skills } from "../content";
import { gsap, prefersReducedMotion, useGsap } from "../lib/motion";

export function Experience() {
  const root = useRef(null);

  useGsap(root, () => {
    if (prefersReducedMotion()) return;
    // the route line draws itself and the little truck drives down it as you read
    gsap.fromTo(".route-fill", { scaleY: 0 }, {
      scaleY: 1, ease: "none",
      scrollTrigger: { trigger: ".route", start: "top 60%", end: "bottom 60%", scrub: true },
    });
    gsap.fromTo(".route-truck", { top: "0%" }, {
      top: "100%", ease: "none",
      scrollTrigger: { trigger: ".route", start: "top 60%", end: "bottom 60%", scrub: true },
    });
    gsap.utils.toArray(".stop").forEach((el) => {
      gsap.from(el, {
        y: 40, autoAlpha: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    });
  });

  return (
    <section id="experience" className="section experience" ref={root}>
      <div className="wrap exp-grid">
        <header className="exp-head">
          <p className="eyebrow">04 · Experience</p>
          <h2 className="display">
            Reliability<br />at every<br /><em>milestone.</em>
          </h2>
          <p>Every role, most recent first.</p>
        </header>

        <ol className="route">
          <span className="route-line" aria-hidden="true"><span className="route-fill" /></span>
          <span className="route-truck" aria-hidden="true">
            <svg viewBox="0 0 40 22" width="40" height="22">
              <rect x="0" y="2" width="26" height="14" fill="#d8432e" />
              <path d="M27 6 H34 L39 11 V16 H27 Z" fill="#0e1524" />
              <circle cx="8" cy="18" r="3.5" fill="#0e1524" />
              <circle cx="33" cy="18" r="3.5" fill="#0e1524" />
            </svg>
          </span>
          {experience.map((job, i) => (
            <li key={`${job.company}-${job.date}`} className="stop">
              <p className="stop-meta">
                <span>Stop {String(i + 1).padStart(2, "0")}</span>
                <span>{job.date}</span>
              </p>
              <h3>{job.role}</h3>
              <p className="stop-company">{job.company}</p>
              <p>{job.summary}</p>
              {job.points.length > 0 && (
                <ul className="stop-points">
                  {job.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              )}
              <p className="stop-stack">{job.stack}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Skills() {
  let line = 0;
  return (
    <section id="skills" className="section wrap manifest-wrap">
      <div className="manifest">
        <header className="manifest-head">
          <div>
            <p className="eyebrow">05 · Tools</p>
            <h2 className="display">Bill of lading</h2>
          </div>
          <dl>
            <div><dt>Shipper</dt><dd>Gourav Sharma</dd></div>
            <div><dt>B/L No.</dt><dd>GS-SKL-{new Date().getFullYear()}</dd></div>
            <div><dt>Contents</dt><dd>{skills.reduce((n, g) => n + g.items.length, 0)} tools</dd></div>
          </dl>
        </header>

        <table>
          <thead>
            <tr><th scope="col">Line</th><th scope="col">Description</th><th scope="col">Class</th></tr>
          </thead>
          <tbody>
            {skills.flatMap((g) =>
              g.items.map((s) => {
                line += 1;
                return (
                  <tr key={`${g.group}-${s}`}>
                    <td>{String(line).padStart(2, "0")}</td>
                    <td>{s}</td>
                    <td>{g.group}</td>
                  </tr>
                );
              }),
            )}
          </tbody>
        </table>
        <p className="manifest-foot">Received in good order and condition. Ready to ship.</p>
      </div>
    </section>
  );
}
