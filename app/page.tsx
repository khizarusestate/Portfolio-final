export default function Home() {
  return (
    <main className="site-shell" id="home">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="center-bloom" aria-hidden="true" />
      <div className="light-horizon" aria-hidden="true" />
      <div className="floor-reflection" aria-hidden="true" />
      <div className="glass-frame" aria-hidden="true" />

      <div className="page-content">
        <header className="topbar">
          <a className="brand" href="#home" aria-label="Khizar Hayat home">
            <span className="brand-mark">K<span>H</span></span>
            <span className="brand-divider" />
            <span className="brand-caption">SOFTWARE<br />DEVELOPER</span>
          </a>

          <nav className="main-nav" aria-label="Main navigation">
            <a className="nav-link active" href="#home">Home</a>
            <a className="nav-link" href="#about">About</a>
            <a className="nav-link" href="#expertise">Expertise</a>
          </nav>

          <a className="top-contact" href="mailto:hello@khizarhayat.dev">
            Let&apos;s talk <span>↗</span>
          </a>
        </header>

        <section className="hero-content" aria-labelledby="hero-title">
          <div className="hero-left" id="about">
            <p className="eyebrow"><span className="status-dot" /> INDEPENDENT SOFTWARE DEVELOPER</p>
            <h1 id="hero-title">
              Digital experiences<br />
              <span>crafted with purpose.</span>
            </h1>
            <p className="hero-description">
              I turn thoughtful ideas into refined digital products — combining
              clean interfaces, purposeful interactions, and dependable engineering.
            </p>
            <a className="primary-cta" href="mailto:hello@khizarhayat.dev">
              LET&apos;S TALK <span>↗</span>
            </a>
          </div>

          <div className="hero-right" id="expertise">
            <p>
              From the first sketch to the final interaction, I build web
              experiences that feel intuitive, look considered, and work beautifully.
            </p>
            <div className="skill-tags" aria-label="Areas of expertise">
              <span>WEB DEVELOPMENT</span>
              <span>REACT &amp; NEXT.JS</span>
              <span>UI ENGINEERING</span>
              <span>API INTEGRATION</span>
            </div>
            <div className="hero-index"><span>01</span><i /> DIGITAL CRAFT &amp; DEVELOPMENT</div>
          </div>
        </section>
      </div>
    </main>
  );
}
