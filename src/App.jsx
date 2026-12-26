import { useState } from "react";
import Fort from "./Fort.jsx";
import Review from "./Review.jsx";
import { certifications, links, skills } from "./content.js";

const outside = { target: "_blank", rel: "noreferrer" };

function Hero() {
  return (
    <div className="sky hero band">
      <header className="top">
        <a className="name" href="#main">
          Aditya Kudale
        </a>
        <nav aria-label="Sections">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#credentials">Certifications</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <div className="hero-grid">
        <div>
          <h1>I build AI software, and the tools that check it’s secure.</h1>
          <p className="lead">
            I’m a Digital Specialist Engineer at Infosys in Bengaluru. My skills cover full-stack development,
            generative AI and application security.
          </p>
          <p className="actions">
            <a className="button" href={`mailto:${links.email}`}>
              Email me
            </a>
            <a className="button quiet" href={links.resume} download>
              Download résumé
            </a>
          </p>
          <p className="actions">
            <a href={links.github} {...outside}>
              GitHub
            </a>
            <a href={links.linkedin} {...outside}>
              LinkedIn
            </a>
          </p>
        </div>
        <div>
          <Review />
          <p className="note">A made-up example, not a real system.</p>
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <section className="band about" id="about">
      <div className="photo">
        <img
          src="./img/aditya-Herosection.jpg"
          alt="Aditya leaning on a stone fort wall at sunset, with a white lighthouse behind"
          width="960"
          height="960"
        />
      </div>
      <div>
        <h2>About me</h2>
        <p className="lead">
          I take features all the way, from the React screen to the database to the server they run on, and I back
          every change with automated tests.
        </p>
        <p>
          I joined Infosys in July 2025, after a computer science degree at KLE Technological University in Hubli.
          My résumé has the details of my experience and projects.
        </p>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="band deep" id="skills">
      <h2>Skills</h2>
      <dl className="skills">
        {skills.map(({ area, core, more }) => (
          <div key={area}>
            <dt>{area}</dt>
            <dd>
              {core.length > 0 && <strong>{core.join(", ")}</strong>}
              {core.length > 0 && ", "}
              {more.join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Credentials() {
  return (
    <section className="band credentials" id="credentials">
      <div>
        <h2>Certifications</h2>
        <ul className="certs">
          {certifications.map(([name, issuer, date]) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>
                {issuer}, {date}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2>Education</h2>
        <h3>B.E. in Computer Science and Engineering</h3>
        <p>KLE Technological University, Hubli, 2021 to 2025</p>
        <h2>Coding challenges</h2>
        <p>Solved more than 150 problems on LeetCode, GeeksforGeeks and Coding Ninjas.</p>
        <p>Competed in the Adobe GenSolve Hackathon, Flipkart GRiD and the Amazon ML Challenge.</p>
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
    <section className="sky contact" id="contact">
      <div className="band">
        <h2>Get in touch</h2>
        <p className="lead">Have a question about my work, or something to build? Send me an email.</p>
        <p>
          <a className="address" href={`mailto:${links.email}`}>
            {links.email}
          </a>
        </p>
        <p className="actions">
          <button type="button" className="button" onClick={copy}>
            Copy email address
          </button>
          <a href={links.resume} download>
            Download résumé
          </a>
          <a href={links.linkedin} {...outside}>
            LinkedIn
          </a>
          <a href={links.github} {...outside}>
            GitHub
          </a>
          <span role="status">{copied}</span>
        </p>
      </div>
      <Fort />
    </section>
  );
}

export default function App() {
  return (
    <>
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Credentials />
        <Contact />
      </main>
      <footer className="band">
        <p>Aditya Kudale, Bengaluru</p>
        <a href={`${links.github}/Portfolio-React_JS`} {...outside}>
          Source for this site
        </a>
      </footer>
    </>
  );
}
