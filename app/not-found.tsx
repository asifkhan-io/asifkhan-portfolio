import type { Metadata } from "next";
import Link from "next/link";
import { BackToTop } from "./components/back-to-top";
import { SiteHeader } from "./components/site-header";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Asif Khan" },
  description: "That page could not be found. Return to Asif Khan’s portfolio to explore projects and get in touch.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="content-page">
        <section className="content-page-heading page-shell" aria-labelledby="not-found-title">
          <p className="section-index">404 · PAGE NOT FOUND</p>
          <h1 id="not-found-title" className="content-page-title">
            This page<br /><em>is out of orbit.</em>
          </h1>
          <p className="content-page-lede">
            The link may be outdated, or the page may have moved. Head back to the portfolio or browse the selected work.
          </p>
          <div className="content-page-links">
            <Link className="button button-primary" href="/">Back to home <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" href="/projects">Browse projects <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
      </main>
      <footer className="site-footer page-shell">
        <Link className="wordmark" href="/">ASIF KHAN<span>®</span></Link>
        <p>DESIGNED WITH INTENTION · BUILT IN ISLAMABAD</p>
        <div className="footer-links">
          <a href="https://github.com/asifkhan-io" target="_blank" rel="noreferrer">GITHUB ↗</a>
          <a href="https://linkedin.com/in/asif-khan-547105375" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
        </div>
        <BackToTop href="#not-found-title" />
      </footer>
    </>
  );
}
