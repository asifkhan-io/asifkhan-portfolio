"use client";

import { useEffect, useState, type ComponentType } from "react";

export function CustomCursorLoader() {
  const [Cursor, setCursor] = useState<ComponentType | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let active = true;
    void import("./custom-cursor").then(({ CustomCursor }) => {
      if (active) setCursor(() => CustomCursor);
    });

    return () => {
      active = false;
    };
  }, []);

  return Cursor ? <Cursor /> : null;
}
