"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type SiteHeaderProps = {
  isHome?: boolean;
};

export function SiteHeader({ isHome = false }: SiteHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const topHref = isHome ? "#top" : "/#top";

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className={`site-header${isOpen ? " menu-open" : ""}`}>
      <Link className="wordmark" href={topHref} aria-label="Asif Khan home" onClick={closeMenu}>
        ASIF KHAN<span>®</span>
      </Link>

      <button
        ref={menuButtonRef}
        className="mobile-menu-toggle"
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="primary-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span>{isOpen ? "CLOSE" : "MENU"}</span>
        <span className="menu-toggle-icon" aria-hidden="true">
          <i />
          <i />
        </span>
      </button>

      <nav
        className={`primary-nav${isOpen ? " is-open" : ""}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        <Link href="/projects" onClick={closeMenu}>Projects</Link>
        <Link href="/about" onClick={closeMenu}>About</Link>
        <Link className="nav-contact" href="/contact" onClick={closeMenu}>
          Let’s talk <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
  );
}
