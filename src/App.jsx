import { useState } from "react";
import Fort from "./Fort.jsx";
import { badges, certifications, contests, links, skills, ticker } from "./content.js";

const outside = { target: "_blank", rel: "noreferrer" };

function Hero() {
  return (
    <div className="hero">
      <header className="top band">
        <a className="name" href="#main">Aditya Kudale</a>
        <nav aria-label="Sections">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#background">Background</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <div className="intro band">
        <p className="role">Digital Specialist Engineer at Infosys</p>
        <h1>
          Aditya <br />
          Kudale
        </h1>
        <p className="pitch">I build full-stack and generative AI software, with security designed in from the start.</p>
        <p className="actions">
          <a className="button" href={links.resume} download>Download résumé</a>
          <a className="button quiet" href={`mailto:${links.email}`}>Email me</a>
        </p>
      </div>
      <Fort />
    </div>
  );
}

function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      {[0, 1].map((copy) => (
        <ul key={copy}>
          {ticker.map((item) => <li key={item}>{item}</li>)}
        </ul>
      ))}
    </div>
  );
}

function About() {
  return (
    <section className="about band" id="about">
      <div className="photo">
        <img
          src="./img/aditya-Herosection.jpg"
          alt="Aditya leaning on a stone fort wall at sunset, with a white lighthouse behind"
          width="960"
          height="960"
        />
      </div>
      <div>
        <h2>I care about the whole build</h2>
        <p className="lead">
          The screen people touch, the API behind it, the model that powers it and the server it runs on. I work
          across all of them, and I back every change with automated tests.
        </p>
        <p>
          I’m based in Bengaluru, with 1.5 years of experience in full-stack and generative AI development. My
          work brings together React and TypeScript, Python and FastAPI, Java and Spring Boot, and application
          security.
        </p>
        <p className="actions">
          <a href={links.linkedin} {...outside}>LinkedIn</a>
          <a href={links.github} {...outside}>GitHub</a>
        </p>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="band" id="skills">
      <h2>What I work with</h2>
      <div className="tiles">
        {skills.map(({ area, tone, wide, core, more }) => (
          <article key={area} className={`tile rise ${tone} ${wide ? "wide" : ""}`}>
            <h3>{area}</h3>
            <ul className="core">{core.map((s) => <li key={s}>{s}</li>)}</ul>
            <ul className="more">{more.map((s) => <li key={s}>{s}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Background() {
  return (
    <section className="background" id="background">
      <div className="band">
        <h2>Where I’ve been</h2>
        <ol className="path">
          <li className="rise">
            <p className="when">2021 to 2025</p>
            <h3>B.E. Computer Science and Engineering</h3>
            <p>KLE Technological University, Hubli</p>
          </li>
          <li className="rise">
            <p className="when">July 2025 to now</p>
            <h3>Digital Specialist Engineer</h3>
            <p>Infosys Limited, Bengaluru. Full-stack development, generative AI and application security.</p>
          </li>
        </ol>

        <h2>Certifications</h2>
        <ul className="certs">
          {certifications.map(([name, level, from]) => (
            <li key={name} className="rise">
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path className="ribbon" d="M15 27 11 46l13-6 13 6-4-19Z" />
                <circle cx="24" cy="18" r="16" />
                <path className="tick" d="m17 18 5 5 9-10" />
              </svg>
              <h3>{name}</h3>
              <p>{level}</p>
              <p>{from}</p>
            </li>
          ))}
        </ul>
        <p className="badges">
          <strong>Google Cloud skill badges, June to September 2026:</strong> {badges.join(", ")}.
        </p>
      </div>
    </section>
  );
}

function Challenges() {
  return (
    <section className="challenges band">
      <div>
        <p className="big">150+</p>
        <p className="lead">data structures and algorithms problems solved on LeetCode, GeeksforGeeks and Coding Ninjas</p>
      </div>
      <div>
        <h2>Competed in</h2>
        <ul>{contests.map((c) => <li key={c}>{c}</li>)}</ul>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied("Copied");
    } catch {
      setCopied("Couldn’t copy. Select the address instead.");
    }
    setTimeout(() => setCopied(""), 3000);
  };
  return (
    <section className="contact band" id="contact">
      <h2>Let’s build something</h2>
      <a className="address" href={`mailto:${links.email}`}>{links.email}</a>
      <p className="actions">
        <button type="button" className="button" onClick={copy}>Copy email address</button>
        <a className="button quiet" href={links.resume} download>Download résumé</a>
        <a href={links.linkedin} {...outside}>LinkedIn</a>
        <a href={links.github} {...outside}>GitHub</a>
        <span role="status">{copied}</span>
      </p>
    </section>
  );
}

export default function App() {
  return (
    <>
      <main id="main">
        <Hero />
        <Ticker />
        <About />
        <Skills />
        <Background />
        <Challenges />
        <Contact />
      </main>
      <footer className="band">
        <p>Aditya Kudale, Bengaluru</p>
        <a href={`${links.github}/Portfolio-React_JS`} {...outside}>Source for this site</a>
      </footer>
    </>
  );
}
