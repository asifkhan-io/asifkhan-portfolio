import Link from "next/link";

type SiteHeaderProps = {
  isHome?: boolean;
};

export function SiteHeader({ isHome = false }: SiteHeaderProps) {
  const topHref = isHome ? "#top" : "/#top";

  return (
    <header className="site-header">
      <Link className="wordmark" href={topHref} aria-label="Asif Khan home">
        ASIF KHAN<span>®</span>
      </Link>

      <details className="site-menu">
        <summary className="mobile-menu-toggle">
          <span className="menu-label-open">Menu</span>
          <span className="menu-label-close">Close</span>
          <span className="menu-toggle-icon" aria-hidden="true">
            <i />
            <i />
          </span>
        </summary>
        <nav className="primary-nav" id="primary-navigation" aria-label="Main navigation">
          <Link href="/projects" prefetch={false}>Projects</Link>
          <Link href="/about#experience" prefetch={false}>Experience</Link>
          <Link href="/about#skills" prefetch={false}>Skills</Link>
          <Link href="/about#services" prefetch={false}>Services</Link>
          <Link href="/about#education" prefetch={false}>Education</Link>
          <Link href="/about#about" prefetch={false}>About</Link>
          <Link className="nav-contact" href="/contact" prefetch={false}>
            Let’s talk <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </details>
    </header>
  );
}
