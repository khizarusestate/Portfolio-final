"use client";

import { ArrowDownRight, ArrowUpRight, Braces, Code2, Cpu, Database, Github, Linkedin, Menu, MoveUpRight } from "lucide-react";
import { useState } from "react";

const skills = ["Product-minded development", "Frontend engineering", "Full-stack applications"];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="portfolio-shell" id="top">
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <div className="grain" />
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />

      <div className="glass-stage">
        <header className="site-header">
          <a href="#top" className="identity" aria-label="Khizar Hayat home">
            <span className="monogram">K<span>.</span></span>
            <span className="identity-rule" />
            <span className="identity-name">KHIZAR HAYAT<small>SOFTWARE DEVELOPER</small></span>
          </a>

          <nav className={menuOpen ? "navigation navigation-open" : "navigation"}>
            <a className="nav-active" href="#top" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#work" onClick={() => setMenuOpen(false)}>Selected work</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>

          <a className="header-availability" href="#contact">
            <span className="availability-dot" /> AVAILABLE FOR SELECT PROJECTS <ArrowUpRight size={13} />
          </a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            <Menu size={21} />
          </button>
        </header>

        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span>SOFTWARE ENGINEERING / DIGITAL CRAFT</span><i /></div>
            <h1 id="hero-title">I build things<br />that feel <em>different.</em></h1>
            <p className="hero-intro">
              I engineer thoughtful digital products — blending modern web technologies,
              refined interfaces, and reliable systems into experiences that matter.
            </p>
            <div className="hero-actions">
              <a href="#work" className="button-primary">EXPLORE MY WORK <MoveUpRight size={15} /></a>
              <a href="#about" className="text-link">A LITTLE ABOUT ME <ArrowDownRight size={15} /></a>
            </div>
          </div>

          <div className="artwork" aria-label="Abstract animated three dimensional glass sculpture">
            <div className="tech-grid" aria-hidden="true" />
            <div className="art-glow" />
            <div className="tech-readout readout-top"><span>CORE / 001</span><b>ONLINE</b></div>
            <div className="tech-readout readout-side"><span>STACK</span><strong>REACT · NEXT.JS</strong><strong>NODE · DATABASE</strong></div>
            <div className="art-ring ring-back" />
            <div className="art-ring ring-mid" />
            <div className="art-ring ring-front" />
            <div className="glass-core">
              <div className="core-inner" />
              <div className="core-highlight" />
              <div className="core-refraction" />
            </div>
            <div className="glass-ribbon ribbon-a" />
            <div className="glass-ribbon ribbon-b" />
            <div className="glass-ribbon ribbon-c" />
            <div className="tech-node node-one"><Code2 size={15} /><span>FRONTEND</span></div>
            <div className="tech-node node-two"><Database size={15} /><span>BACKEND</span></div>
            <div className="tech-node node-three"><Cpu size={15} /><span>LOGIC</span></div>
            <div className="tech-node node-four"><Braces size={15} /><span>CODE</span></div>
            <div className="art-floor" />
            <div className="art-caption"><span>FIG. 001</span><span>FORM / LIGHT / MATTER</span></div>
            <span className="floating-index">01</span>
          </div>

          <div className="hero-footnote"><span>BASED IN PAKISTAN</span><i /> <span>WORKING WORLDWIDE</span></div>
        </section>

        <div className="bottom-line">
          <span>DESIGN × ENGINEERING</span>
          <span className="bottom-center">BUILT WITH PRECISION / v1.0</span>
          <a href="#about">SCROLL TO DISCOVER <ArrowDownRight size={13} /></a>
        </div>
      </div>

      <section className="below-section about-section" id="about">
        <div className="section-kicker">01 / THE PERSON BEHIND THE PIXELS</div>
        <div className="about-grid">
          <h2>Not just websites.<br /><span>Experiences with a point of view.</span></h2>
          <div className="about-copy">
            <p>I’m Khizar — a software developer focused on building polished, purposeful digital products. I care about the details people notice, and the engineering they don’t.</p>
            <div className="skill-list">{skills.map((skill) => <span key={skill}>{skill}<ArrowUpRight size={13} /></span>)}</div>
            <div className="tech-stack"><span>TECHNOLOGIES</span><div><b>REACT</b><b>NEXT.JS</b><b>TYPESCRIPT</b><b>NODE.JS</b><b>REST APIs</b><b>POSTGRESQL</b></div></div>
          </div>
        </div>
      </section>

      <section className="below-section work-section" id="work">
        <div className="section-kicker">02 / SELECTED WORK</div>
        <div className="work-heading"><h2>Made to work.<br /><em>Built to be remembered.</em></h2><p>A closer look at digital products, commerce experiences and tools brought to life through code.</p></div>
        <div className="work-placeholder">
          <span>SELECTED PROJECTS</span><span>CASE STUDIES COMING INTO FOCUS <ArrowUpRight size={14} /></span>
        </div>
      </section>

      <footer className="below-section contact-section" id="contact">
        <div className="section-kicker">03 / HAVE SOMETHING IN MIND?</div>
        <div className="contact-row"><h2>Let’s make<br /><em>something matter.</em></h2><a href="mailto:hello@khizarhayat.dev" className="contact-link">START A CONVERSATION <ArrowUpRight size={17} /></a></div>
        <div className="footer-meta"><span>© 2026 KHIZAR HAYAT</span><span>CRAFTED WITH INTENTION</span><div><a href="https://github.com/khizarusestate" aria-label="GitHub"><Github size={16} /></a><a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin size={16} /></a></div></div>
      </footer>
    </main>
  );
}