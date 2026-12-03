"use client";

import { useEffect, useState } from "react";

type BackToTopProps = {
  href: string;
};

export function BackToTop({ href }: BackToTopProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      setIsVisible(window.scrollY > 420);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <a className="back-to-top" href={href} aria-label="Back to top">
      <span aria-hidden="true">↑</span>
    </a>
  );
}
