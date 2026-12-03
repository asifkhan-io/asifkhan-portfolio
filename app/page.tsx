import { BackToTop } from "./components/back-to-top";
import { ContactForm } from "./components/contact-form";
import { HeroArt } from "./components/hero-art";
import { SiteHeader } from "./components/site-header";

type Project = {
  number: string;
  name: string;
  type: string;
  description: string;
  stack: string;
  href?: string;
  caseStudy?: string;
  source?: string;
  visual: string;
  label: string;
};

const projects: Project[] = [
  {
    number: "01",
    name: "Clinova",
    type: "FLAGSHIP · DENTAL BOOKING PRODUCT",
    description:
      "A bilingual dental-clinic booking product with public appointment flows, clinic operations screens, and server-validated scheduling.",
    stack: "Next.js · PostgreSQL · Drizzle · Better Auth",
    href: "https://clinova-beta.vercel.app/",
    caseStudy: "/projects/clinova",
    visual: "clinova",
    label: "CARE / 01",
  },
  {
    number: "02",
    name: "Notes, with a proper foundation",
    type: "FULL-STACK WEB APP",
    description:
      "A signed-in notes workspace built on user-scoped PostgreSQL data, Drizzle queries, and a server-rendered Next.js interface.",
    stack: "Next.js · TypeScript · PostgreSQL · Drizzle",
    href: "https://notes-app-black-five-88.vercel.app/",
    caseStudy: "/projects/notes-app",
    source: "https://github.com/asifkhan-io/NotesApp",
    visual: "notes",
    label: "N / 02",
  },
  {
    number: "03",
    name: "A conversational AI interface",
    type: "AI PRODUCT",
    description:
      "A streaming Groq chat with browser-saved conversations, selectable assistant personas, Markdown replies, and image or text attachments.",
    stack: "Next.js · React · Groq API · Markdown",
    href: "https://asif-chatbot.vercel.app/",
    caseStudy: "/projects/ai-chatbot",
    source: "https://github.com/asifkhan-io/AI-Chatbot",
    visual: "chat",
    label: "AI / 03",
  },
  {
    number: "04",
    name: "BoldStride",
    type: "SHOPIFY STOREFRONT",
    description:
      "A live storefront shaped through Dawn theme customization, with tailored product pages, variants, and metafields built in Liquid.",
    stack: "Shopify · Liquid · Dawn",
    href: "https://boldstride.shop/",
    visual: "shop",
    label: "SHOP / 04",
  },
  {
    number: "05",
    name: "Travel Me",
    type: "WEB EXPERIENCE",
    description:
      "A Next.js rebuild of the Jadoo travel landing-page experience, with responsive editorial sections and Supabase-backed sign-up and account routes.",
    stack: "Next.js · React · Supabase Auth",
    href: "https://travel-me-lilac.vercel.app/",
    source: "https://github.com/asifkhan-io/travel-me",
    visual: "travel",
    label: "WEB / 05",
  },
  {
    number: "06",
    name: "NodeMedCore",
    type: "BUSINESS WEBSITE",
    description:
      "A healthcare services website composed from React sections for services, process, supporting information, and contact, with responsive navigation.",
    stack: "React · Vite · CSS",
    href: "https://nodemedcore.com/",
    source: "https://github.com/asifkhan-io/nodemedcore-react",
    visual: "med",
    label: "WEB / 06",
  },
  {
    number: "07",
    name: "Restaurant reservations, connected",
    type: "AUTOMATION WORKFLOW",
    description:
      "A Make.com workflow that captures reservations in Airtable and Google Sheets, then sends AI-written SMS messages.",
    stack: "Make.com · Airtable · Google Sheets · OpenAI",
    visual: "flow",
    label: "FLOW / 07",
  },
];

const capabilities = [
  "TypeScript",
  "React",
  "Next.js App Router",
  "Shopify & Liquid",
  "PostgreSQL",
  "Drizzle ORM",
  "Supabase",
  "LLM integrations",
  "Make.com",
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader isHome />

      <main id="main-content">
      <section className="hero page-shell" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> FULL-STACK DEVELOPER · AI AUTOMATION BUILDER</p>
          <h1 id="hero-title">
            Full-stack products.
            <br />
            <span>Built for</span> people.
          </h1>
          <p className="hero-intro">
            I’m Asif Khan, a BS Software Engineering student building full-stack
            web products and practical AI automations. I work across interfaces,
            APIs, and data with React, Next.js, and TypeScript.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore selected work <span aria-hidden="true">↓</span>
            </a>
            <a className="text-link" href="mailto:asifk.code@gmail.com">
              Get in touch <span aria-hidden="true">↗</span>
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
            <p className="section-index">02 — SELECTED WORK</p>
            <h2 id="work-title">A few things<br /><em>made real.</em></h2>
          </div>
          <p className="section-note">
            Web products, commerce, and connected systems. Each project is a
            chance to learn the whole shape of the problem.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className={`project-card${project.number === "01" ? " project-card-featured" : ""}`} key={project.number}>
              <div className={`project-visual visual-${project.visual}`}>
                <span className="visual-index">{project.label}</span>
                <div className="visual-art" aria-hidden="true">
                  <span className="visual-orb" />
                  <span className="visual-panel visual-panel-one" />
                  <span className="visual-panel visual-panel-two" />
                  <span className="visual-panel visual-panel-three" />
                  <span className="visual-mark">{project.number}</span>
                </div>
                {project.href && <span className="visual-open" aria-hidden="true">↗</span>}
              </div>
              <div className="project-meta">
                <p className="project-type">{project.type}</p>
                <span className="project-number">{project.number}</span>
              </div>
              <h3>
                {project.href ? (
                  <a href={project.href} target="_blank" rel="noreferrer">
                    {project.name}
                  </a>
                ) : project.name}
              </h3>
              <p className="project-description">{project.description}</p>
              <p className="project-stack">{project.stack}</p>
              {project.caseStudy && (
                <a className="case-study-link" href={project.caseStudy}>
                  Read the case study <span aria-hidden="true">↗</span>
                </a>
              )}
              {project.source && (
                <a className="project-source-link" href={project.source} target="_blank" rel="noreferrer">
                  Source <span aria-hidden="true">↗</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about" aria-labelledby="about-title">
        <div className="page-shell about-layout">
          <div className="about-heading">
            <p className="section-index">03 — A LITTLE ABOUT ME</p>
            <h2 id="about-title">Curious by nature.<br /><em>Builder by practice.</em></h2>
          </div>
          <div className="about-copy">
            <p>
              I’m Asif Khan, a BS Software Engineering student at International
              Islamic University Islamabad. I build full-stack web products and
              AI-assisted workflows, learning by taking ideas through the
              interface, application logic, and data model.
            </p>
            <p>
              Recent work includes Clinova, a multi-tenant booking product for
              dental clinics; NotesApp, a user-scoped notes application; and a
              Groq-powered chat interface. I’m especially interested in the
              decisions that make software dependable as well as clear to use.
            </p>
            <a className="text-link" href="https://github.com/asifkhan-io" target="_blank" rel="noreferrer">
              Find me on GitHub <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="/projects/clinova">
              Read the Clinova case study <span aria-hidden="true">↗</span>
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
        <p className="section-index">04 — HAVE A GOOD ONE IN MIND?</p>
        <div className="contact-layout">
          <h2 id="contact-title">Let’s make<br /><em>something matter.</em></h2>
          <div className="contact-copy">
            <p>
              I’m open to remote opportunities, thoughtful collaborations, and
              conversations about building useful things.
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
