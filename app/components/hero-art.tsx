"use client";

import type { PointerEvent } from "react";

function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
  if (
    event.pointerType === "touch" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const bounds = event.currentTarget.getBoundingClientRect();
  if (bounds.width === 0 || bounds.height === 0) return;

  const pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
  const pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
  const element = event.currentTarget;

  element.style.setProperty("--pointer-tilt-x", `${(-pointerY * 3.5).toFixed(2)}deg`);
  element.style.setProperty("--pointer-tilt-y", `${(pointerX * 5).toFixed(2)}deg`);
  element.style.setProperty("--pointer-float-x", `${(pointerX * 5).toFixed(2)}px`);
  element.style.setProperty("--pointer-float-y", `${(pointerY * 4).toFixed(2)}px`);
}

function resetPointerPosition(event: PointerEvent<HTMLDivElement>) {
  const element = event.currentTarget;
  element.style.setProperty("--pointer-tilt-x", "0deg");
  element.style.setProperty("--pointer-tilt-y", "0deg");
  element.style.setProperty("--pointer-float-x", "0px");
  element.style.setProperty("--pointer-float-y", "0px");
}

export function HeroArt() {
  return (
    <div
      className="hero-art"
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointerPosition}
    >
      <div className="art-index">FIELD NOTES&nbsp; / &nbsp;01—07</div>
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit orbit-three" />
      <div className="core-sculpture">
        <div className="core-shadow" />
        <div className="core-sphere" />
        <div className="core-orbit" />
        <div className="core-satellite-track">
          <div className="core-satellite" />
        </div>
      </div>
      <div className="art-card art-card-top">
        <span>01 / SYSTEMS</span>
        <strong>Clear thinking<br />in every layer.</strong>
      </div>
      <div className="art-card art-card-bottom">
        <span>02 / BUILDING</span>
        <strong>From first sketch<br />to shipped product.</strong>
      </div>
      <div className="art-coordinate">33°41&apos; N<br />73°03&apos; E</div>
      <div className="art-caption">A PRACTICE IN PROGRESS</div>
    </div>
  );
}
