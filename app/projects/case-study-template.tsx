import type { CompactCaseStudy } from "./case-study-data";
import Link from "next/link";
import { BackToTop } from "../components/back-to-top";
import { SiteHeader } from "../components/site-header";

export function CompactCaseStudyPage({ study }: { study: CompactCaseStudy }) {
  return (
    <>
      <Link className="skip-link" href="#case-study-content">Skip to content</Link>
      <SiteHeader />
      <main id="case-study-content" className="case-study compact-case-study">
        <section className="case-hero page-shell" aria-labelledby="case-title">
          <Link className="case-back" href="/projects">← Back to projects</Link>
          <p className="section-index">CASE STUDY&nbsp; / &nbsp;{study.category}</p>
          <div className="case-hero-grid">
            <div>
              <h1 id="case-title">{study.projectName}</h1>
              <p className="case-lede">{study.summary}</p>
            </div>
            <div className="case-hero-aside">
              <p>{study.title}</p>
              <div className="case-hero-links">
                {study.live && <a className="button button-primary" href={study.live} target="_blank" rel="noreferrer">Live project <span aria-hidden="true">↗</span></a>}
                {study.source && <a className="case-source-link" href={study.source} target="_blank" rel="noreferrer">Source <span aria-hidden="true">↗</span></a>}
                {!study.source && <span className="case-source-link">Source not provided</span>}
              </div>
            </div>
          </div>
          <div className={`case-hero-art case-art-${study.slug}`} aria-hidden="true">
            <div className="case-art-orbit" />
            <div className="case-art-orbit case-art-orbit-two" />
            <div className="case-note-card case-note-card-one">
              <span>{study.projectName.toUpperCase()}</span><i /><i /><i /><b>{study.category}</b>
            </div>
            <div className="case-note-card case-note-card-two">
              <span>PROJECT / DETAIL</span><i /><i /><i />
            </div>
            <div className="case-art-caption">A PROJECT BY ASIF KHAN</div>
          </div>
        </section>

        <section className="case-overview page-shell" aria-labelledby="problem-title">
          <p className="section-index">01 — THE PROBLEM</p>
          <div className="case-overview-grid">
            <h2 id="problem-title">The starting<br /><em>point.</em></h2>
            <div><p>{study.problem}</p></div>
          </div>
        </section>

        <section className="case-architecture" aria-labelledby="solution-title">
          <div className="page-shell">
            <p className="section-index">02 — THE SOLUTION</p>
            <div className="case-section-head">
              <h2 id="solution-title">Designed to<br /><em>work in practice.</em></h2>
              <p>{study.solution}</p>
            </div>
            <div className="architecture-flow compact-flow" aria-label={`${study.projectName} implementation overview`}>
              <div className="architecture-node architecture-node-accent"><span>01</span><strong>Experience</strong><small>Interface and user flow</small></div>
              <div className="architecture-connector" aria-hidden="true">→</div>
              <div className="architecture-node"><span>02</span><strong>Application</strong><small>Project logic and integration</small></div>
              <div className="architecture-connector" aria-hidden="true">→</div>
              <div className="architecture-node architecture-node-database"><span>03</span><strong>Services</strong><small>{study.stack.slice(0, 2).join(" · ")}</small></div>
            </div>
          </div>
        </section>

        <section className="case-tech-section" aria-labelledby="stack-title">
          <div className="page-shell">
            <p className="section-index">03 — THE STACK</p>
            <div className="case-section-head"><h2 id="stack-title">Tools for<br /><em>the job.</em></h2><p>Technologies used in this project.</p></div>
            <ul className="case-tech-grid">
              {study.stack.map((technology) => <li key={technology}><strong>{technology}</strong><span>{study.projectName}</span></li>)}
            </ul>
          </div>
        </section>

        <section className="case-contribution page-shell" aria-labelledby="learned-title">
          <p className="section-index">04 — WHAT I LEARNED</p>
          <div className="case-overview-grid"><h2 id="learned-title">Notes from<br /><em>the build.</em></h2><div><p>{study.learned}</p><Link className="text-link" href="/projects">Explore all projects <span aria-hidden="true">↗</span></Link></div></div>
        </section>
      </main>
      <footer className="site-footer page-shell">
        <Link className="wordmark" href="/#top">ASIF KHAN<span>®</span></Link>
        <p>DESIGNED WITH INTENTION · BUILT IN ISLAMABAD</p>
        <div className="footer-links"><a href="https://github.com/asifkhan-io" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://linkedin.com/in/asif-khan-547105375" target="_blank" rel="noreferrer">LINKEDIN ↗</a></div>
        <BackToTop href="#case-title" />
      </footer>
    </>
  );
}
