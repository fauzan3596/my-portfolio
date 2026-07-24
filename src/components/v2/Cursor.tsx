"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/**
 * Decorative trailing cursor: amber dot + lagging ring that grows over
 * interactive elements. Native cursor stays visible for usability.
 */
const Cursor = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const fine = window.matchMedia("(pointer: fine)").matches;
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (!fine || reduce || !contextSafe) return;

      const dot = dotRef.current!;
      const ring = ringRef.current!;
      const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" });
      const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });
      const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
      const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });

      let shown = false;
      const onMove = contextSafe((e: PointerEvent) => {
        if (!shown) {
          shown = true;
          gsap.to([dot, ring], { autoAlpha: 1, duration: 0.3 });
        }
        dotX(e.clientX);
        dotY(e.clientY);
        ringX(e.clientX);
        ringY(e.clientY);
      });

      const onOver = contextSafe((e: MouseEvent) => {
        const interactive = (e.target as Element).closest(
          "a, button, input, textarea, [data-hover]"
        );
        gsap.to(ring, {
          scale: interactive ? 2.1 : 1,
          opacity: interactive ? 0.35 : 1,
          duration: 0.35,
          ease: "power3.out",
        });
      });

      window.addEventListener("pointermove", onMove);
      window.addEventListener("mouseover", onOver);
      return () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("mouseover", onOver);
      };
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} aria-hidden className="hidden md:block">
      <div
        ref={dotRef}
        className="pointer-events-none invisible fixed left-0 top-0 z-[80] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--v2-amber)] opacity-0"
      />
      <div
        ref={ringRef}
        className="pointer-events-none invisible fixed left-0 top-0 z-[80] h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--v2-amber)] opacity-0"
      />
    </div>
  );
};

export default Cursor;
