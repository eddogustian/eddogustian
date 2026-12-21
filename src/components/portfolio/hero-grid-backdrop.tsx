"use client";

import * as React from "react";
import "./hero-grid.css";

/**
 * Interactive 3D perspective moving-grid backdrop with cursor-tracking
 * orange (#ff9e38) radial glow.
 *
 * Designed to sit as the first child of a `<section className="hero-grid-section ...">`:
 * - Zero layout impact (`position: absolute; inset: 0; z-index: 0; pointer-events: none`)
 * - Zero React re-renders during pointer tracking (mutates scoped CSS custom properties via rAF)
 * - Automatically pauses rAF loop when cursor is idle or outside the Hero Section
 */
export function HeroGridBackdrop() {
  const backdropRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const backdrop = backdropRef.current;
    const host = backdrop?.parentElement;
    if (!backdrop || !host) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const coarsePointerQuery = window.matchMedia(
      "(hover: none), (pointer: coarse)"
    );

    let rafId: number | null = null;
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let hasPosition = false;

    const writeCoords = (x: number, y: number) => {
      backdrop.style.setProperty("--hero-grid-x", `${x.toFixed(1)}px`);
      backdrop.style.setProperty("--hero-grid-y", `${y.toFixed(1)}px`);
    };

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      if (reducedMotionQuery.matches || (Math.abs(dx) < 0.35 && Math.abs(dy) < 0.35)) {
        currentX = targetX;
        currentY = targetY;
        writeCoords(currentX, currentY);
        rafId = null;
        return;
      }

      currentX += dx * 0.24;
      currentY += dy * 0.24;
      writeCoords(currentX, currentY);
      rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const updateTargetFromEvent = (event: PointerEvent, snap = false) => {
      if (event.pointerType === "touch" && coarsePointerQuery.matches) {
        return;
      }

      const rect = backdrop.getBoundingClientRect();
      targetX = event.clientX - rect.left;
      targetY = event.clientY - rect.top;

      if (!hasPosition || snap || reducedMotionQuery.matches) {
        currentX = targetX;
        currentY = targetY;
        hasPosition = true;
        writeCoords(currentX, currentY);
      } else {
        scheduleTick();
      }

      backdrop.style.setProperty("--hero-grid-glow-opacity", "1");
    };

    const handlePointerEnter = (event: PointerEvent) => {
      updateTargetFromEvent(event, true);
    };

    const handlePointerMove = (event: PointerEvent) => {
      updateTargetFromEvent(event, false);
    };

    const handlePointerLeave = (event: PointerEvent) => {
      if (event.pointerType === "touch" && coarsePointerQuery.matches) {
        return;
      }
      backdrop.style.setProperty("--hero-grid-glow-opacity", "0");
    };

    host.addEventListener("pointerenter", handlePointerEnter, { passive: true });
    host.addEventListener("pointermove", handlePointerMove, { passive: true });
    host.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    return () => {
      host.removeEventListener("pointerenter", handlePointerEnter);
      host.removeEventListener("pointermove", handlePointerMove);
      host.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div ref={backdropRef} className="hero-grid-backdrop" aria-hidden="true">
      <div className="hero-grid-layer">
        <span className="hero-grid-move" />
      </div>
      <div className="hero-grid-layer hero-grid-glow">
        <span className="hero-grid-move" />
      </div>
    </div>
  );
}
