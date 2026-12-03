const projects = [
  {
    number: "01",
    name: "Notes, with a proper foundation",
    type: "FULL-STACK WEB APP",
    description:
      "A notes app built around a relational PostgreSQL schema, Drizzle ORM, and typed data access, rendered with React Server Components and Suspense.",
    stack: "Next.js · TypeScript · PostgreSQL · Drizzle",
    href: "https://notes-app-black-five-88.vercel.app/",
    caseStudy: "/projects/notes-app",
    visual: "notes",
    label: "N / 01",
  },
  {
    number: "02",
    name: "A conversational AI interface",
    type: "AI PRODUCT",
    description:
      "A responsive chat interface connected to the Groq API through a Next.js Route Handler, with the model configured through environment variables.",
    stack: "Next.js · TypeScript · Groq API",
    href: "https://asif-chatbot.vercel.app/",
    visual: "chat",
    label: "AI / 02",
  },
  {
    number: "03",
    name: "BoldStride",
    type: "SHOPIFY STOREFRONT",
    description:
      "A live storefront shaped through Dawn theme customization, with tailored product pages, variants, and metafields built in Liquid.",
    stack: "Shopify · Liquid · Dawn",
    href: "https://boldstride.shop/",
    visual: "shop",
    label: "SHOP / 03",
  },
  {
    number: "04",
    name: "Travel Me",
    type: "WEB EXPERIENCE",
    description:
      "A responsive travel agency landing page with Supabase email sign-up and login, deployed on Vercel.",
    stack: "Next.js · React · Supabase Auth",
    href: "https://travel-me-lilac.vercel.app/",
    visual: "travel",
    label: "WEB / 04",
  },
  {
    number: "05",
    name: "NodeMedCore",
    type: "BUSINESS WEBSITE",
    description:
      "A responsive business website built from reusable React components, custom CSS layouts, and interactive navigation.",
    stack: "React · CSS",
    href: "https://nodemedcore.com/",
    visual: "med",
    label: "WEB / 05",
  },
  {
    number: "06",
    name: "Clinova",
    type: "DENTAL BOOKING EXPERIENCE",
    description:
      "A bilingual appointment-booking experience for dental clinics, presenting patient-facing information in English and Arabic.",
    stack: "ENGLISH · العربية",
    href: "https://clinova-beta.vercel.app/",
    visual: "clinova",
    label: "CARE / 06",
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
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Asif Khan home">
          ASIF KHAN<span>®</span>
        </a>
        <nav className="primary-nav" aria-label="Main navigation">
          <a href="#work">Selected work</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main id="main-content">
      <section className="hero page-shell" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEERING · ISLAMABAD, PK</p>
          <h1 id="hero-title">
            Thoughtful software.
            <br />
            <span>Built to feel</span> human.
          </h1>
          <p className="hero-intro">
            I’m Asif, a full-stack developer and software engineering student.
            I turn ideas into useful web products, commerce experiences, and
            AI-powered workflows.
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

        <div className="hero-art" aria-hidden="true">
          <div className="art-index">FIELD NOTES&nbsp; / &nbsp;01—07</div>
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="core-sculpture">
            <div className="core-shadow" />
            <div className="core-sphere" />
            <div className="core-orbit" />
            <div className="core-satellite" />
          </div>
          <div className="art-card art-card-top">
            <span>01 / SYSTEMS</span>
            <strong>Clear thinking<br />in every layer.</strong>
          </div>
          <div className="art-card art-card-bottom">
            <span>02 / BUILDING</span>
            <strong>From first sketch<br />to shipped product.</strong>
          </div>
          <div className="art-coordinate">33°41&apos; N<br />73°03&apos; E</div>
          <div className="art-caption">A PRACTICE IN PROGRESS</div>
        </div>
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
            <article className="project-card" key={project.number}>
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
              I’m studying Software Engineering at International Islamic
              University Islamabad, while building projects that take me from
              polished interfaces to databases, authentication, and AI APIs.
            </p>
            <p>
              My work has included a live Shopify storefront, full-stack Next.js
              apps, and no-code automations. I like understanding how the pieces
              fit together — and making the experience feel simple on the other
              side.
            </p>
            <a className="text-link" href="https://github.com/asifkhan-io" target="_blank" rel="noreferrer">
              Find me on GitHub <span aria-hidden="true">↗</span>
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
              asifk.code@gmail.com <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
      </main>

      <footer className="site-footer page-shell">
        <a className="wordmark" href="#top">ASIF KHAN<span>®</span></a>
        <p>DESIGNED WITH INTENTION · BUILT IN ISLAMABAD</p>
        <div className="footer-links">
          <a href="https://github.com/asifkhan-io" target="_blank" rel="noreferrer">GITHUB ↗</a>
          <a href="https://linkedin.com/in/asif-khan-547105375" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
        </div>
        <a className="back-to-top" href="#top" aria-label="Back to top">↑</a>
      </footer>
    </>
  );
}
