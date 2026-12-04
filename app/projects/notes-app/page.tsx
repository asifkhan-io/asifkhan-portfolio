import type { Metadata } from "next";
import Link from "next/link";
import { BackToTop } from "../../components/back-to-top";
import { SiteHeader } from "../../components/site-header";

export const metadata: Metadata = {
  title: "NotesApp Project Case Study",
  description:
    "Explore Asif Khan’s NotesApp case study: a Next.js notes app with Auth.js sign-in, user-scoped PostgreSQL data, and Drizzle ORM.",
  keywords: ["Next.js notes app", "Auth.js", "PostgreSQL", "Drizzle ORM", "full-stack project"],
  alternates: { canonical: "/projects/notes-app" },
  openGraph: {
    title: "NotesApp Project Case Study | Asif Khan",
    description:
      "A signed-in notes workflow built with Next.js, Auth.js, Drizzle ORM, and user-owned PostgreSQL records.",
    url: "https://asifkhan-portfolio.vercel.app/projects/notes-app",
    siteName: "Asif Khan®",
    type: "article",
    images: [{ url: "/projects/notes-app/opengraph-image", width: 1200, height: 630, alt: "NotesApp full-stack project by Asif Khan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NotesApp Project Case Study | Asif Khan",
    description: "A signed-in notes workflow with Next.js, Auth.js, Drizzle ORM, and user-owned PostgreSQL data.",
    images: ["/projects/notes-app/opengraph-image"],
  },
};

const technologies = [
  { name: "Next.js", detail: "App Router · Server Components · Server Actions" },
  { name: "TypeScript", detail: "Typed application code" },
  { name: "Auth.js", detail: "Credentials provider · JWT sessions" },
  { name: "PostgreSQL", detail: "Neon database · relational schema" },
  { name: "Drizzle ORM", detail: "Schema, queries, and migrations" },
  { name: "Tailwind CSS", detail: "Responsive application interface" },
  { name: "bcryptjs", detail: "Password hashing and verification" },
];

const decisions = [
  {
    number: "01",
    title: "Resolve the user on the server",
    description:
      "The app reads the Auth.js session, resolves its user record, and redirects visitors without a signed-in user to the login page.",
  },
  {
    number: "02",
    title: "Scope note access to its owner",
    description:
      "Notes queries combine the note ID with the current user's ID. The database schema also links each note to a user with a foreign key.",
  },
  {
    number: "03",
    title: "Validate at the server boundary",
    description:
      "The create-note server action trims content and rejects notes shorter than 10 characters before writing to the database.",
  },
];

export default function NotesAppCaseStudy() {
  return (
    <>
      <Link className="skip-link" href="#case-study-content">Skip to content</Link>
      <SiteHeader />

      <main id="case-study-content" className="case-study">
        <section className="case-hero page-shell" aria-labelledby="case-title">
          <Link className="case-back" href="/#work">← Back to selected work</Link>
          <p className="section-index">CASE STUDY&nbsp; / &nbsp;FULL-STACK APPLICATION</p>
          <div className="case-hero-grid">
            <div>
              <h1 id="case-title">Notes<span>App</span></h1>
              <p className="case-lede">
                A personal notes workflow built around sign-in, user-owned data,
                and a small set of focused actions.
              </p>
            </div>
            <div className="case-hero-aside">
              <p>
                I built this project while studying full-stack development,
                connecting the interface to authentication, server-side data
                access, and a relational database.
              </p>
              <div className="case-hero-links">
                <a className="button button-primary" href="https://notes-app-black-five-88.vercel.app/" target="_blank" rel="noreferrer">
                  Open the app <span aria-hidden="true">↗</span>
                </a>
                <a className="case-source-link" href="https://github.com/asifkhan-io/NotesApp" target="_blank" rel="noreferrer">
                  Source on GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
          <div className="case-hero-art" aria-hidden="true">
            <div className="case-art-orbit" />
            <div className="case-art-orbit case-art-orbit-two" />
            <div className="case-note-card case-note-card-one">
              <span>NOTE / 001</span>
              <i />
              <i />
              <i />
              <b>IMPORTANT</b>
            </div>
            <div className="case-note-card case-note-card-two">
              <span>NOTE / 002</span>
              <i />
              <i />
              <i />
            </div>
            <div className="case-art-caption">A USER-OWNED DATA MODEL</div>
          </div>
        </section>

        <section className="case-overview page-shell" aria-labelledby="overview-title">
          <p className="section-index">01 — THE PROJECT</p>
          <div className="case-overview-grid">
            <h2 id="overview-title">A small product.<br /><em>A full-stack shape.</em></h2>
            <div>
              <p>
                NotesApp lets an authenticated user create notes, browse their
                own list, filter for important notes, and change a note’s
                importance. The project goal visible in the implementation is
                to connect that everyday workflow to real authentication and
                persistent, user-linked data.
              </p>
              <p className="case-muted">
                The repository also contains blog and reading-list features;
                this case study focuses on the notes workflow.
              </p>
            </div>
          </div>
        </section>

        <section className="case-architecture" aria-labelledby="architecture-title">
          <div className="page-shell">
            <p className="section-index">02 — ARCHITECTURE</p>
            <div className="case-section-head">
              <h2 id="architecture-title">From session<br /><em>to stored note.</em></h2>
              <p>
                Server-rendered routes and server actions use the current
                session to access only the signed-in user’s records.
              </p>
            </div>
            <div className="architecture-flow" aria-label="NotesApp architecture">
              <div className="architecture-node">
                <span>01</span><strong>Browser</strong><small>Notes list · create form</small>
              </div>
              <div className="architecture-connector" aria-hidden="true">→</div>
              <div className="architecture-node architecture-node-accent">
                <span>02</span><strong>Next.js App Router</strong><small>Server Components · Server Actions · GET API</small>
              </div>
              <div className="architecture-connector" aria-hidden="true">→</div>
              <div className="architecture-node">
                <span>03</span><strong>Auth.js session</strong><small>Credentials · JWT session</small>
              </div>
              <div className="architecture-connector" aria-hidden="true">→</div>
              <div className="architecture-node architecture-node-database">
                <span>04</span><strong>Drizzle + PostgreSQL</strong><small>Users · notes · ownership relation</small>
              </div>
            </div>
            <p className="architecture-note">
              The public API route returns notes for the current user and returns
              HTTP 401 when there is no authenticated user.
            </p>
          </div>
        </section>

        <section className="case-implementation page-shell" aria-labelledby="implementation-title">
          <p className="section-index">03 — IMPLEMENTATION &amp; DECISIONS</p>
          <div className="case-section-head">
            <h2 id="implementation-title">Details that<br /><em>keep it grounded.</em></h2>
            <p>
              These are the engineering concerns visible in the code: identity,
              ownership, and valid input crossing the server boundary.
            </p>
          </div>
          <div className="decision-list">
            {decisions.map((decision) => (
              <article className="decision-row" key={decision.number}>
                <span className="decision-number">{decision.number}</span>
                <h3>{decision.title}</h3>
                <p>{decision.description}</p>
              </article>
            ))}
          </div>
          <div className="case-scope-note">
            <span>IMPLEMENTED SCOPE</span>
            <p>
              The current repository supports creating, reading, filtering, and
              marking notes important. It does not currently include note edit
              or delete actions.
            </p>
          </div>
        </section>

        <section className="case-tech-section" aria-labelledby="tech-title">
          <div className="page-shell">
            <p className="section-index">04 — TECHNOLOGY</p>
            <div className="case-section-head">
              <h2 id="tech-title">The tools<br /><em>behind the notes.</em></h2>
              <p>
                Listed from the repository’s dependencies and current
                implementation.
              </p>
            </div>
            <ul className="case-tech-grid">
              {technologies.map((technology) => (
                <li key={technology.name}>
                  <strong>{technology.name}</strong>
                  <span>{technology.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="case-contribution page-shell" aria-labelledby="contribution-title">
          <p className="section-index">05 — MY CONTRIBUTION</p>
          <div className="case-overview-grid">
            <h2 id="contribution-title">Built across<br /><em>the stack.</em></h2>
            <div>
              <p>
                The repository history attributes the project commits to Asif
                Khan. My work progressed from the initial Next.js app through
                the Drizzle/PostgreSQL data layer, authentication, note actions,
                Tailwind styling, and fixes to the blog and reading-list flows.
              </p>
              <a className="text-link" href="https://github.com/asifkhan-io/NotesApp/commits/main" target="_blank" rel="noreferrer">
                Review the commit history <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="case-next page-shell" aria-label="Continue exploring">
          <p className="section-index">NEXT — MORE WORK IN PROGRESS</p>
          <div>
            <h2>One idea at a time.<br /><em>One system at a time.</em></h2>
            <Link className="button button-primary" href="/#work">
              Back to selected work <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </main>

      <footer className="site-footer page-shell">
        <Link className="wordmark" href="/#top">ASIF KHAN<span>®</span></Link>
        <p>DESIGNED WITH INTENTION · BUILT IN ISLAMABAD</p>
        <div className="footer-links">
          <a href="https://github.com/asifkhan-io" target="_blank" rel="noreferrer">GITHUB ↗</a>
          <a href="https://linkedin.com/in/asif-khan-547105375" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
        </div>
        <BackToTop href="#case-title" />
      </footer>
    </>
  );
}
