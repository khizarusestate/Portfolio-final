import { ArrowUpRight } from "lucide-react";
import Orb from "@/components/Orb";

const mail = "mailto:khizarusestate@gmail.com";
const links = [["Home", "#home"], ["About", "#about"], ["Services", "#services"]];
const services = [
  ["Web applications", "Full-stack products with React, Node.js, Express and MongoDB."],
  ["Interface development", "Responsive, carefully finished screens with Vite, Tailwind and Framer Motion."],
  ["Marketplaces and stores", "Platforms like FixItNow, a home services marketplace for Pakistan."],
];

export default function Home() {
  return (
    <main>
      <div className="stage" id="home">
        <div className="frame">
          <header className="bar">
            <a href="#home" className="brand">KHIZAR</a>
            <nav className="nav" aria-label="Main">
              {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
            </nav>
            <a className="talk" href={mail}>Let’s talk <ArrowUpRight size={15} /></a>
            <details className="menu">
              <summary aria-label="Menu"><i /><i /></summary>
              <div>{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
            </details>
          </header>

          <div className="scene" aria-hidden="true">
            <Orb />
            <span className="shadow" />
          </div>

          <section className="intro">
            <h1><strong>Design that feels.</strong> Code that performs.</h1>
            <p>I’m Khizar Hayat, a full-stack developer building clean, fast digital products your audience can connect with.</p>
            <a className="cta" href={mail}>Let’s talk <ArrowUpRight size={17} /></a>
          </section>

          <aside className="aside">
            <p><strong>From intuitive interfaces to solid backends,</strong> I take an idea all the way to a working product.</p>
            <ul>{["UI/UX", "MERN stack", "Development"].map((t) => <li key={t}>{t}</li>)}</ul>
          </aside>
        </div>
      </div>

      <section className="section" id="about">
        <h2>About</h2>
        <p>I’m an independent developer based in Pakistan. I design, build and maintain my own projects from the first screen to the database.</p>
      </section>

      <section className="section" id="services">
        <h2>Services</h2>
        <ul>{services.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
      </section>
    </main>
  );
}
