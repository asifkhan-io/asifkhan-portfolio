import type { Metadata } from "next";
import Link from "next/link";
import { BackToTop } from "../../components/back-to-top";
import { SiteHeader } from "../../components/site-header";

export const metadata: Metadata = {
  title: "Clinova Project Case Study",
  description:
    "Explore Asif Khan’s Clinova case study: a bilingual dental clinic booking app built with Next.js, PostgreSQL, Drizzle ORM, and Better Auth.",
  keywords: ["Clinova", "dental booking app", "Next.js project", "full-stack development", "PostgreSQL"],
  alternates: { canonical: "/projects/clinova" },
  openGraph: {
    title: "Clinova Project Case Study | Asif Khan",
    description:
      "A bilingual dental clinic booking product with clinic-scoped access, local-time availability, and server-validated appointments.",
    url: "https://asifkhan-portfolio.vercel.app/projects/clinova",
    siteName: "Asif Khan®",
    type: "article",
    images: [{ url: "/projects/clinova/opengraph-image", width: 1200, height: 630, alt: "Clinova dental booking project by Asif Khan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clinova Project Case Study | Asif Khan",
    description: "A bilingual dental clinic booking product with clinic-scoped access and server-validated appointments.",
    images: ["/projects/clinova/opengraph-image"],
  },
};

const technologies = [
  { name: "Next.js", detail: "App Router · server pages · route handlers" },
  { name: "React + TypeScript", detail: "Typed UI and server-side workflows" },
  { name: "Tailwind CSS", detail: "Utility-based application styling" },
  { name: "PostgreSQL", detail: "Relational data · tenant constraints" },
  { name: "Drizzle ORM", detail: "Schema, queries, and migrations" },
  { name: "Better Auth", detail: "Identity and session management" },
  { name: "next-intl", detail: "English and Arabic · locale routing" },
  { name: "Vitest + Playwright", detail: "Unit, integration, and browser tests" },
];

const engineeringNotes = [
  {
    number: "01",
    title: "Availability is a server decision",
    description:
      "The browser can request a slot, but the booking service reloads clinic rules, providers, and existing appointments before accepting it. A database exclusion constraint protects the final write if two requests race for the same time.",
  },
  {
    number: "02",
    title: "Clinic data stays within its tenant",
    description:
      "Clinic membership supplies the authorization scope. Server-side guards and clinic-scoped repository calls apply that scope to protected workflows, while database relationships reinforce the tenant boundary.",
  },
  {
    number: "03",
    title: "Local schedules use explicit time zones",
    description:
      "Clinic hours are interpreted using the clinic’s IANA time zone, while appointment instants are stored and compared in UTC. Slot generation accounts for daylight-saving gaps and clinic booking rules.",
  },
  {
    number: "04",
    title: "Patients do not need an account",
    description:
      "The public flow books as a guest and returns a private appointment link for follow-up actions. Clinic owners and staff use authenticated, role-aware dashboard routes.",
  },
];

export default function ClinovaCaseStudy() {
  return (
    <>
      <Link className="skip-link" href="#case-study-content">Skip to content</Link>
      <SiteHeader />

      <main id="case-study-content" className="case-study">
        <section className="case-hero page-shell" aria-labelledby="case-title">
          <Link className="case-back" href="/#work">← Back to selected work</Link>
          <p className="section-index">CASE STUDY&nbsp; / &nbsp;BOOKING PRODUCT</p>
          <div className="case-hero-grid">
            <div>
              <h1 id="case-title">Clinova<span>®</span></h1>
              <p className="case-lede">
                A bilingual appointment-booking product shaped around clinic
                schedules, patient access, and careful handling of time.
              </p>
            </div>
            <div className="case-hero-aside">
              <p>
                I worked across the product’s booking flow and clinic operations:
                from generating available slots to the server and database rules
                that decide whether an appointment can be confirmed.
              </p>
              <div className="case-hero-links">
                <a className="button button-primary" href="https://clinova-beta.vercel.app/" target="_blank" rel="noreferrer">
                  Open the beta <span aria-hidden="true">↗</span>
                </a>
                <span className="case-source-link">Source repository is private</span>
              </div>
            </div>
          </div>
          <div className="case-hero-art" aria-hidden="true">
            <div className="case-art-orbit" />
            <div className="case-art-orbit case-art-orbit-two" />
            <div className="case-note-card case-note-card-one">
              <span>CLINIC / 01</span>
              <i />
              <i />
              <i />
              <b>BOOKING OPEN</b>
            </div>
            <div className="case-note-card case-note-card-two">
              <span>APPOINTMENT / 02</span>
              <i />
              <i />
              <i />
            </div>
            <div className="case-art-caption">A CLINIC-SCOPED BOOKING SYSTEM</div>
          </div>
        </section>

        <section className="case-overview page-shell" aria-labelledby="overview-title">
          <p className="section-index">01 — THE PRODUCT</p>
          <div className="case-overview-grid">
            <h2 id="overview-title">Appointments,<br /><em>with context.</em></h2>
            <div>
              <p>
                Clinova is a web application for dental clinics to configure
                services, staff, working hours, closures, and booking rules, then
                share a public booking link with patients. Patients choose a
                service and a time without creating an account; clinic teams
                manage appointments and clinic operations from an authenticated
                dashboard.
              </p>
              <p className="case-muted">
                The current implementation includes English and Arabic locale
                routes, including right-to-left presentation for Arabic.
              </p>
            </div>
          </div>
        </section>

        <section className="case-architecture" aria-labelledby="architecture-title">
          <div className="page-shell">
            <p className="section-index">02 — SYSTEM SHAPE</p>
            <div className="case-section-head">
              <h2 id="architecture-title">From clinic rules<br /><em>to a confirmed visit.</em></h2>
              <p>
                The booking UI gathers a request. Server-side scheduling and
                database constraints decide whether that request can become an
                appointment.
              </p>
            </div>
            <div className="architecture-flow" aria-label="Clinova booking architecture">
              <div className="architecture-node">
                <span>01</span><strong>Patient</strong><small>Service · provider · time</small>
              </div>
              <div className="architecture-connector" aria-hidden="true">→</div>
              <div className="architecture-node architecture-node-accent">
                <span>02</span><strong>Next.js server</strong><small>Validate · recalculate availability</small>
              </div>
              <div className="architecture-connector" aria-hidden="true">→</div>
              <div className="architecture-node">
                <span>03</span><strong>Booking service</strong><small>Clinic rules · schedule · patient data</small>
              </div>
              <div className="architecture-connector" aria-hidden="true">→</div>
              <div className="architecture-node architecture-node-database">
                <span>04</span><strong>PostgreSQL</strong><small>Tenant relations · no-overlap constraint</small>
              </div>
            </div>
          </div>
        </section>

        <section className="case-implementation page-shell" aria-labelledby="decisions-title">
          <p className="section-index">03 — ENGINEERING DECISIONS</p>
          <div className="case-section-head">
            <h2 id="decisions-title">The details<br /><em>make the booking.</em></h2>
            <p>
              These are implementation choices visible in the services, data
              access layer, schema, and tests—not claims about business results.
            </p>
          </div>
          <div className="decision-list">
            {engineeringNotes.map((note) => (
              <article className="decision-row" key={note.number}>
                <span className="decision-number">{note.number}</span>
                <h3>{note.title}</h3>
                <p>{note.description}</p>
              </article>
            ))}
          </div>
          <div className="case-scope-note">
            <span>PRODUCT SCOPE</span>
            <p>
              The current scope does not include patient accounts or online
              payments. The public flow uses private appointment links for
              follow-up actions, while clinic access is authenticated.
            </p>
          </div>
        </section>

        <section className="case-tech-section" aria-labelledby="tech-title">
          <div className="page-shell">
            <p className="section-index">04 — TECHNOLOGY</p>
            <div className="case-section-head">
              <h2 id="tech-title">A typed stack<br /><em>with real boundaries.</em></h2>
              <p>Selected from the repository’s dependencies and current implementation.</p>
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
            <h2 id="contribution-title">Product work<br /><em>through the stack.</em></h2>
            <div>
              <p>
                In the Git history, commits attributed to me cover the
                availability engine, public booking and patient changes, clinic
                calendar and staff workflows, booking notifications, rate
                limiting, data-erasure flow, localization for Pakistan, and
                clinic share tools such as QR and WhatsApp links. The repository
                also contains co-authored work, so this list reflects my
                attributed changes rather than claiming sole authorship of the
                whole product.
              </p>
              <a className="text-link" href="https://github.com/asifkhan-io/Clinova" target="_blank" rel="noreferrer">
                Repository access is restricted <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="case-next page-shell" aria-label="Continue exploring">
          <p className="section-index">NEXT — A DIFFERENT KIND OF PRODUCT</p>
          <div>
            <h2>Streaming answers.<br /><em>Saved conversations.</em></h2>
            <Link className="button button-primary" href="/projects/ai-chatbot">
              Explore the AI Chatbot <span aria-hidden="true">↗</span>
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
        <BackToTop href="#top" />
      </footer>
    </>
  );
}
