import Hero from "./sections/Hero";
import Services from "./sections/Services";
import Work from "./sections/Work";
import { Experience, Skills } from "./sections/Experience";
import Contact from "./sections/Contact";
import { profile } from "./content";
import { useSmoothScroll } from "./lib/motion";

function Nav() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#top" className="nav-mark">GS<span>/</span>{profile.name}</a>
        <nav aria-label="Sections">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  useSmoothScroll();

  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <Nav />
      <a className="tab" href="#contact">Available for work</a>
      <main>
        <Hero />
        <Services />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <p>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
          <ul>
            {profile.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  );
}
