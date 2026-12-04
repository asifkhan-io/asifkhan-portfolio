import type { Metadata } from "next";
import Link from "next/link";
import { BackToTop } from "../components/back-to-top";
import { SiteHeader } from "../components/site-header";
import { capabilities } from "../site-data";

export const metadata: Metadata = {
  title: { absolute: "About Asif Khan | Full-Stack Developer" },
  description:
    "Meet Asif Khan, a BS Software Engineering student at IIUI and full-stack developer in Islamabad building web applications and practical AI automations.",
  keywords: ["Asif Khan", "full-stack developer Islamabad", "software engineering student", "Next.js developer"],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Asif Khan | Full-Stack Developer",
    description:
      "BS Software Engineering student at IIUI, building full-stack web applications and exploring AI automation.",
    url: "https://asifkhan-portfolio.vercel.app/about",
    type: "profile",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "About Asif Khan, full-stack developer and software engineering student" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Asif Khan | Full-Stack Developer",
    description: "BS Software Engineering student at IIUI, building full-stack web applications and exploring AI automation.",
    images: ["/twitter-image"],
  },
};

export default function AboutPage() {
  return (
    <>
      <Link className="skip-link" href="#main-content">Skip to content</Link>
      <SiteHeader />
      <main id="main-content" className="content-page">
        <header className="content-page-heading page-shell">
          <p className="section-index">ABOUT ASIF KHAN</p>
          <h1 className="content-page-title">Software engineering student.<br /><span>Full-stack developer.</span></h1>
          <p className="content-page-lede">
            I’m Asif Khan, a BS Software Engineering student at International
            Islamic University Islamabad (IIUI), based in Islamabad, Pakistan.
            I build web applications across the interface, server logic, and data layer.
          </p>
        </header>
        <section className="content-page-body about-section" aria-labelledby="approach-title">
          <div className="page-shell about-layout">
            <div className="about-heading">
              <p className="section-index">HOW I WORK</p>
              <h2 id="approach-title">Thoughtful interfaces.<br /><em>Dependable systems.</em></h2>
            </div>
            <div className="about-copy">
              <p>
                I work with React, Next.js, TypeScript, and PostgreSQL to build
                full-stack web products. My projects include Clinova, a bilingual
                dental-clinic booking app; NotesApp, a user-scoped notes workspace;
                and a streaming AI chat interface.
              </p>
              <p>
                I’m also interested in AI automation. One portfolio project connects
                reservation data in Airtable and Google Sheets with AI-written SMS
                messages through Make.com.
              </p>
              <div className="content-page-links">
                <a className="text-link" href="/asif-khan-cv.pdf" target="_blank" rel="noreferrer">
                  View my CV <span aria-hidden="true">↗</span>
                </a>
                <a className="text-link" href="/asif-khan-cv.pdf" download="Asif-Khan-CV.pdf">
                  Download CV <span aria-hidden="true">↓</span>
                </a>
                <a className="text-link" href="https://github.com/asifkhan-io" target="_blank" rel="noreferrer">
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div className="capabilities">
              <p className="section-index">TOOLS IN MY PROJECTS</p>
              <ul>{capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul>
            </div>
          </div>
        </section>
        <section className="case-next page-shell" aria-label="Continue exploring">
          <p className="section-index">NEXT — SELECTED PROJECTS</p>
          <div>
            <h2>See the work.<br /><em>Read the case studies.</em></h2>
            <Link className="button button-primary" href="/projects">Explore projects <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
      </main>
      <footer className="site-footer page-shell">
        <Link className="wordmark" href="#main-content">ASIF KHAN<span>®</span></Link>
        <p>DESIGNED WITH INTENTION · BUILT IN ISLAMABAD</p>
        <div className="footer-links">
          <a href="https://github.com/asifkhan-io" target="_blank" rel="noreferrer">GITHUB ↗</a>
          <a href="https://linkedin.com/in/asif-khan-547105375" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
        </div>
        <BackToTop href="#main-content" />
      </footer>
    </>
  );
}
