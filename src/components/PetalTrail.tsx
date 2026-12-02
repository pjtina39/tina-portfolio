"use client";

/**
 * A light trail of jasmine petals behind the mouse. A petal drops every few
 * dozen pixels of movement, drifts down, turns and fades out in under a
 * second. Nothing is drawn for touch input or when the visitor asks for
 * reduced motion. Petals ignore the pointer, so clicks pass through.
 *
 * Uses a ref callback (React 19 runs the returned cleanup on unmount)
 * instead of an effect, per the project's no-useEffect lint rule.
 */
const GAP = 34; // px of travel between petals
const MAX = 14; // petals on screen at once

function attach(layer: HTMLDivElement | null) {
  if (!layer) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  let lastX = -1;
  let lastY = -1;

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || reduced.matches) return;
    if (lastX < 0) {
      lastX = e.clientX;
      lastY = e.clientY;
      return;
    }
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    if (dx * dx + dy * dy < GAP * GAP) return;
    lastX = e.clientX;
    lastY = e.clientY;
    if (layer.childElementCount >= MAX) return;

    const petal = document.createElement("span");
    petal.className = "petal";
    const size = 9 + Math.random() * 6;
    petal.style.left = `${e.clientX - dx * 0.35 + (Math.random() - 0.5) * 10}px`;
    petal.style.top = `${e.clientY - dy * 0.35 + (Math.random() - 0.5) * 10}px`;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 1.45}px`;
    petal.style.setProperty("--r0", `${Math.random() * 360}deg`);
    petal.style.setProperty("--r1", `${(Math.random() - 0.5) * 220}deg`);
    petal.style.setProperty("--dx", `${(Math.random() - 0.5) * 26}px`);
    petal.addEventListener("animationend", () => petal.remove(), { once: true });
    layer.appendChild(petal);
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  return () => window.removeEventListener("pointermove", onMove);
}

export function PetalTrail() {
  return <div ref={attach} aria-hidden className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" />;
}
