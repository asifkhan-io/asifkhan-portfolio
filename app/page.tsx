import { BackToTop } from "./components/back-to-top";
import { ContactForm } from "./components/contact-form";
import { HeroArt } from "./components/hero-art";
import { SiteHeader } from "./components/site-header";
import { StructuredData } from "./components/structured-data";
import { ProjectCard } from "./components/project-card";
import { capabilities, projects } from "./site-data";

export default function Home() {
  return (
    <>
      <StructuredData />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader isHome />

      <main id="main-content">
      <section className="hero page-shell" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> BS SOFTWARE ENGINEERING STUDENT · FULL-STACK DEVELOPER</p>
          <h1 id="hero-title">
            Full-stack developer.
            <br />
            <span>Building for</span> people.
          </h1>
          <p className="hero-intro">
            I’m Asif Khan, a software engineering student at IIUI in Islamabad.
            I build full-stack web applications with React, Next.js, TypeScript,
            and PostgreSQL, and explore practical AI automation.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore selected work <span aria-hidden="true">↓</span>
            </a>
            <a className="text-link" href="mailto:asifk.code@gmail.com">
              Get in touch <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="hero-cv-actions" aria-label="Curriculum vitae">
            <a href="/asif-khan-cv.pdf" target="_blank" rel="noreferrer">
              View CV <span aria-hidden="true">↗</span>
            </a>
            <a href="/asif-khan-cv.pdf" download="Asif-Khan-CV.pdf">
              Download CV <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-footnote">
            <span>OPEN TO REMOTE OPPORTUNITIES</span>
            <span>BS SOFTWARE ENGINEERING · IIUI</span>
          </div>
        </div>

        <HeroArt />
      </section>

      <section className="intro-band page-shell" aria-label="Introduction">
        <p className="section-index">01 — THE APPROACH</p>
        <p className="intro-statement">
          Good software should be <em>considered</em> — from the first interaction
          to the system underneath it.
        </p>
        <p className="intro-aside">
          I work across interface, data, and automation, learning by building
          things people can actually use.
        </p>
      </section>

      <section className="work-section page-shell" id="work" aria-labelledby="work-title">
        <div className="section-heading">
          <div>
            <p className="section-index">02 — PROJECTS</p>
            <h2 id="work-title">Selected work.<br /><em>Built end to end.</em></h2>
          </div>
          <p className="section-note">
            Full-stack web applications, e-commerce, and AI automation projects.
            Explore the case studies for implementation details and technology choices.
            <br /><a className="case-study-link" href="/projects">Browse all projects <span aria-hidden="true">↗</span></a>
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} featured={project.number === "01"} />
          ))}
        </div>
      </section>

      <section className="about-section" id="about" aria-labelledby="about-title">
        <div className="page-shell about-layout">
          <div className="about-heading">
            <p className="section-index">03 — ABOUT ASIF KHAN</p>
            <h2 id="about-title">Software engineering student.<br /><em>Full-stack builder.</em></h2>
          </div>
          <div className="about-copy">
            <p>
              I’m Asif Khan, a BS Software Engineering student at International
              Islamic University Islamabad (IIUI) and a full-stack developer
              based in Islamabad, Pakistan. I build web applications across the
              interface, server logic, and data layer.
            </p>
            <p>
              My portfolio includes Clinova, a bilingual dental-clinic booking
              product; NotesApp, a notes application with user-scoped data; and
              a streaming AI chat interface. I’m interested in clear interfaces,
              dependable application logic, and useful AI automations.
            </p>
            <a className="text-link" href="https://github.com/asifkhan-io" target="_blank" rel="noreferrer">
              Find me on GitHub <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="/projects/clinova">
              Read the Clinova case study <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="/about">
              More about Asif <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="capabilities">
            <p className="section-index">CURRENT TOOLKIT</p>
            <ul>
              {capabilities.map((capability) => <li key={capability}>{capability}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="contact-section page-shell" id="contact" aria-labelledby="contact-title">
        <p className="section-index">04 — CONTACT ASIF KHAN</p>
        <div className="contact-layout">
          <h2 id="contact-title">Let’s make<br /><em>something matter.</em></h2>
          <div className="contact-copy">
            <p>
              Have a product idea, a project question, or a role in mind? I’m
              open to remote opportunities and thoughtful collaborations. Email
              me directly, message me on WhatsApp, or use the form below.
            </p>
            <a className="contact-email" href="mailto:asifk.code@gmail.com">
              Email me directly <span aria-hidden="true">↗</span>
            </a>
            <a
              className="whatsapp-link"
              href="https://wa.me/923359763990?text=Hi%20Asif%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect."
              target="_blank"
              rel="noreferrer"
              aria-label="Start a WhatsApp chat with Asif Khan"
            >
              Chat on WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <a className="case-study-link" href="/contact">Contact page <span aria-hidden="true">↗</span></a>
        <ContactForm />
      </section>
      </main>

      <footer className="site-footer page-shell">
        <a className="wordmark" href="#top">ASIF KHAN<span>®</span></a>
        <p>DESIGNED WITH INTENTION · BUILT IN ISLAMABAD</p>
        <div className="footer-links">
          <a href="https://github.com/asifkhan-io" target="_blank" rel="noreferrer">GITHUB ↗</a>
          <a href="https://linkedin.com/in/asif-khan-547105375" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
        </div>
        <BackToTop href="#top" />
      </footer>
    </>
  );
}
