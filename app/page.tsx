import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Command,
  Github,
  Linkedin,
  Mail,
  MoveUpRight,
  Sparkles,
} from "lucide-react";

const capabilities = ["Creative development", "Frontend engineering", "Digital experiences"];

export default function Home() {
  return (
    <main className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <nav className="nav-wrap">
        <a className="brand" href="#" aria-label="Khizar Hayat home">
          <span className="brand-mark">K<span>.</span></span>
          <span className="brand-name">KHIZAR HAYAT</span>
        </a>
        <div className="nav-center">
          <a className="nav-link active" href="#home">Home</a>
          <a className="nav-link" href="#about">About</a>
          <a className="nav-link" href="#work">Selected work</a>
        </div>
        <a className="nav-contact" href="mailto:hello@khizarhayat.dev">
          Let’s talk <ArrowUpRight size={15} />
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="status-dot" /> AVAILABLE FOR SELECT PROJECTS <span className="availability-line" /></div>
          <p className="eyebrow">INDEPENDENT SOFTWARE DEVELOPER <span>—</span> PAKISTAN</p>
          <h1>Building digital<br />things with <span className="serif-word">intention.</span></h1>
          <p className="hero-description">
            I turn thoughtful ideas into refined digital experiences — where
            clean engineering meets considered design.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#work">Explore my work <ArrowUpRight size={17} /></a>
            <a className="text-button" href="#about">A little about me <ArrowDownRight size={16} /></a>
          </div>
          <div className="hero-footnote"><span>01 / 04</span><span className="footnote-rule" /><span>DESIGN MINDED. CODE DRIVEN.</span></div>
        </div>

        <div className="hero-art" aria-label="Abstract glass sculpture">
          <div className="art-orbit orbit-a" />
          <div className="art-orbit orbit-b" />
          <div className="glass-disc disc-back" />
          <div className="glass-disc disc-front">
            <div className="disc-highlight" />
            <div className="disc-core"><span>K</span></div>
          </div>
          <div className="art-cross cross-one">✳</div>
          <div className="art-cross cross-two">✧</div>
          <div className="art-caption"><span>FIG. 001</span><span>FORM / FUNCTION</span></div>
          <div className="art-side-note">A DIGITAL PRACTICE — EST. 2024</div>
        </div>
        <div className="hero-bottom">
          <span>SCROLL TO DISCOVER</span>
          <div className="scroll-track"><span /></div>
          <span>31° 42′ N&nbsp; 74° 02′ E</span>
        </div>
      </section>

      <section className="intro-strip" id="about">
        <div className="intro-label"><span className="tiny-star">✳</span> A NOTE ON MY APPROACH</div>
        <p>Good digital work should feel <em>effortless.</em> I care about the details you notice — and the ones you don’t.</p>
        <a href="mailto:hello@khizarhayat.dev" aria-label="Email Khizar"><ArrowUpRight size={21} /></a>
      </section>

      <section className="below-fold" id="work">
        <div>
          <span className="section-kicker">01 — WHAT I BRING</span>
          <h2>Thoughtful by design.<br /><span>Solid by nature.</span></h2>
        </div>
        <div className="capability-list">
          {capabilities.map((item, index) => (
            <div className="capability" key={item}><span>0{index + 1}</span>{item}<MoveUpRight size={16} /></div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <span>© 2026 KHIZAR HAYAT</span>
        <span>MADE WITH CLARITY & CURIOSITY</span>
        <div className="socials">
          <a href="https://github.com/khizarusestate" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
          <a href="mailto:hello@khizarhayat.dev" aria-label="Email"><Mail size={16} /></a>
        </div>
      </footer>
    </main>
  );
}