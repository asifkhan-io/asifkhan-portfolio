"use client";

import { useEffect, useRef } from "react";

const interactiveSelector =
  'a, button, [role="button"], input, textarea, select, summary, label[for], [contenteditable="true"]';
const textEntrySelector = 'input, textarea, select, [contenteditable="true"]';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    document.documentElement.classList.add("has-custom-cursor");

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      const target = event.target as Element | null;
      const isTextEntry = Boolean(target?.closest(textEntrySelector));
      cursor!.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      cursor!.classList.toggle("is-visible", !isTextEntry);
      cursor!.classList.toggle(
        "is-interactive",
        Boolean(target?.closest(interactiveSelector)) && !isTextEntry,
      );
    }

    function hideCursor() {
      cursor!.classList.remove("is-visible", "is-interactive");
    }

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("blur", hideCursor);
    document.addEventListener("pointerleave", hideCursor);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", hideCursor);
      document.removeEventListener("pointerleave", hideCursor);
    };
  }, []);

  return (
    <div className="custom-cursor" ref={cursorRef} aria-hidden="true">
      <span className="custom-cursor-dot" />
      <span className="custom-cursor-ring" />
    </div>
  );
}
