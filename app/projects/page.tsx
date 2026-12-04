import type { Metadata } from "next";
import Link from "next/link";
import { BackToTop } from "../components/back-to-top";
import { ProjectCard } from "../components/project-card";
import { SiteHeader } from "../components/site-header";
import { projects } from "../site-data";

export const metadata: Metadata = {
  title: "Full-Stack, Next.js & AI Automation Projects",
  description:
    "Explore Asif Khan’s full-stack development portfolio: Next.js and React apps, a dental booking product, an AI chatbot, e-commerce work, and automation projects.",
  keywords: ["full-stack developer projects", "Next.js projects", "React portfolio", "AI automation projects", "TypeScript applications"],
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | Asif Khan Full-Stack Developer",
    description:
      "Selected Next.js, React, AI product, e-commerce, and automation projects by Asif Khan.",
    url: "https://asifkhan-portfolio.vercel.app/projects",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Full-stack development and AI automation projects by Asif Khan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Full-Stack, Next.js & AI Automation Projects | Asif Khan",
    description: "Selected Next.js, React, AI product, e-commerce, and automation projects by Asif Khan.",
    images: ["/twitter-image"],
  },
};

export default function ProjectsPage() {
  return (
    <>
      <Link className="skip-link" href="#main-content">Skip to content</Link>
      <SiteHeader />
      <main id="main-content" className="content-page">
        <header className="content-page-heading page-shell">
          <p className="section-index">PROJECTS · FULL-STACK · AI AUTOMATION</p>
          <h1 className="content-page-title">Selected projects.<br /><span>Built end to end.</span></h1>
          <p className="content-page-lede">
            A selection of web applications, e-commerce work, and connected
            workflows. The case studies explain implementation choices visible
            in the code; project outcomes are not overstated.
          </p>
        </header>
        <section className="work-section page-shell" aria-labelledby="projects-title">
          <h2 className="visually-hidden" id="projects-title">Full-stack development and AI automation projects</h2>
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard key={project.number} project={project} featured={project.number === "01"} />
            ))}
          </div>
        </section>
        <section className="case-next page-shell" aria-label="Continue exploring">
          <p className="section-index">NEXT — ABOUT</p>
          <div>
            <h2>Student by study.<br /><em>Builder by practice.</em></h2>
            <Link className="button button-primary" href="/about">About Asif <span aria-hidden="true">↗</span></Link>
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
