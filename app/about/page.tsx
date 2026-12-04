import type { Metadata } from "next";
import Link from "next/link";
import { BackToTop } from "../components/back-to-top";
import { SiteHeader } from "../components/site-header";

type Testimonial = { quote: string; name: string; role: string };
const testimonial: Testimonial | undefined = undefined;

const skillGroups = [
  { title: "Frontend", skills: ["React", "Next.js App Router", "TypeScript", "CSS"] },
  { title: "Backend and Data", skills: ["PostgreSQL", "Drizzle ORM", "Supabase", "Route Handlers"] },
  { title: "AI and Automation", skills: ["LLM integrations", "Groq API", "Make.com", "OpenAI"] },
  { title: "Commerce", skills: ["Shopify", "Liquid", "Dawn theme", "Metafields"] },
];

export const metadata: Metadata = {
  title: { absolute: "About Asif Khan | Full-Stack Developer" },
  description:
    "Meet Asif Khan, a BS Software Engineering student at IIUI and full-stack developer in Islamabad building web applications and practical AI automations.",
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
        <header className="content-page-heading page-shell" id="about">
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
              <p>I work with React, Next.js, TypeScript, and PostgreSQL to build full-stack web products. My projects include Clinova, a bilingual dental-clinic booking app; Notes app, a user-scoped notes workspace; and a streaming AI Chatbot.</p>
              <p>I’m also interested in AI automation. One portfolio project connects reservation data in Airtable and Google Sheets with AI-written SMS messages through Make.com.</p>
              <div className="content-page-links">
                <a className="text-link" href="/asif-khan-cv.pdf" target="_blank" rel="noopener noreferrer">View my CV <span aria-hidden="true">↗</span></a>
                <a className="text-link" href="/asif-khan-cv.pdf" download="Asif-Khan-CV.pdf">Download CV <span aria-hidden="true">↓</span></a>
                <a className="text-link" href="https://github.com/asifkhan-io" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
        </section>

        <section className="editorial-section page-shell" id="experience" aria-labelledby="experience-title">
          <p className="section-index">01 — EXPERIENCE</p>
          <div className="editorial-section-heading">
            <h2 id="experience-title">Work in<br /><em>commerce.</em></h2>
            <article className="experience-entry">
              <div className="experience-meta"><span>2024 — PRESENT</span><span>REMOTE · ISLAMABAD</span></div>
              <h3>Web &amp; Shopify Developer</h3>
              <p className="experience-company">NODE Agency · Islamabad</p>
              <ul className="editorial-bullets">
                <li>Work on Shopify Dawn theme customization and Liquid. <span className="confirm-note">[Confirm templates, sections, and theme features handled.]</span></li>
                <li>Contribute to client storefront delivery and revisions. <span className="confirm-note">[Add the kinds of deliverables and your role in handoff.]</span></li>
                <li>Work with product pages, variants, and metafields. <span className="confirm-note">[Keep only items personally implemented for agency clients.]</span></li>
                <li>Collaborate remotely with the NODE Agency team. <span className="confirm-note">[Confirm responsibilities and collaboration workflow.]</span></li>
              </ul>
            </article>
          </div>
        </section>

        <section className="editorial-section skills-section" id="skills" aria-labelledby="skills-title">
          <div className="page-shell">
            <p className="section-index">02 — SKILLS</p>
            <div className="editorial-section-heading">
              <h2 id="skills-title">Tools for<br /><em>the work.</em></h2>
              <div className="skill-groups">
                {skillGroups.map((group) => <section className="skill-group" key={group.title} aria-labelledby={`skill-${group.title.replaceAll(" ", "-")}`}>
                  <h3 id={`skill-${group.title.replaceAll(" ", "-")}`}>{group.title}</h3>
                  <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
                </section>)}
              </div>
            </div>
          </div>
        </section>

        <section className="editorial-section page-shell" id="services" aria-labelledby="services-title">
          <p className="section-index">03 — SERVICES</p>
          <div className="editorial-section-heading">
            <h2 id="services-title">What I can<br /><em>help build.</em></h2>
            <div className="service-list">
              <article className="service-item"><span>01</span><div><h3>Next.js web apps</h3><p>Responsive web products with clear interfaces, application logic, and connected data.</p><Link href="/contact" className="text-link">Discuss a web app <span aria-hidden="true">↗</span></Link></div></article>
              <article className="service-item"><span>02</span><div><h3>Shopify customization</h3><p>Dawn theme and Liquid refinements for storefronts, product pages, and theme content.</p><Link href="/contact" className="text-link">Discuss Shopify work <span aria-hidden="true">↗</span></Link></div></article>
              <article className="service-item"><span>03</span><div><h3>AI automations</h3><p>Connect business tools and use AI to support practical, repeatable workflows.</p><Link href="/contact" className="text-link">Discuss an automation <span aria-hidden="true">↗</span></Link></div></article>
            </div>
          </div>
        </section>

        <section className="editorial-section skills-section" id="education" aria-labelledby="education-title">
          <div className="page-shell">
            <p className="section-index">04 — EDUCATION &amp; LEARNING</p>
            <div className="editorial-section-heading">
              <h2 id="education-title">Study and<br /><em>practice.</em></h2>
              <div className="education-list">
                <article><span>IN PROGRESS</span><h3>BS Software Engineering</h3><p>International Islamic University Islamabad (IIUI)</p></article>
                <article><span>IN PROGRESS</span><h3>Full Stack Open</h3><p>University of Helsinki open course</p></article>
              </div>
            </div>
          </div>
        </section>

        {testimonial && <section className="editorial-section page-shell" aria-labelledby="testimonial-title">
          <p className="section-index">05 — TESTIMONIAL</p>
          <figure className="testimonial-slot"><blockquote id="testimonial-title">“{testimonial.quote}”</blockquote><figcaption>{testimonial.name} · {testimonial.role}</figcaption></figure>
        </section>}

        <section className="case-next page-shell" aria-label="Continue exploring">
          <p className="section-index">NEXT — SELECTED PROJECTS</p>
          <div><h2>See the work.<br /><em>Read the case studies.</em></h2><Link className="button button-primary" href="/projects">Explore projects <span aria-hidden="true">↗</span></Link></div>
        </section>
      </main>
      <footer className="site-footer page-shell">
        <Link className="wordmark" href="#main-content">ASIF KHAN<span>®</span></Link>
        <p>DESIGNED WITH INTENTION · BUILT IN ISLAMABAD</p>
        <div className="footer-links"><a href="https://github.com/asifkhan-io" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://linkedin.com/in/asif-khan-547105375" target="_blank" rel="noreferrer">LINKEDIN ↗</a></div>
        <BackToTop href="#main-content" />
      </footer>
    </>
  );
}