"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Preloader = () => {
  const ref = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setDone(true);
        return;
      }
      const counter = { v: 0 };
      const tl = gsap.timeline({ onComplete: () => setDone(true) });
      tl.to(counter, {
        v: 100,
        duration: 1.25,
        ease: "power2.inOut",
        onUpdate: () => {
          if (numRef.current) {
            numRef.current.textContent = String(
              Math.round(counter.v)
            ).padStart(3, "0");
          }
        },
      })
        .to(".pl-bar", { scaleX: 1, duration: 1.25, ease: "power2.inOut" }, 0)
        .to(".pl-inner", { yPercent: -30, autoAlpha: 0, duration: 0.35 }, "+=0.1")
        .to(
          ref.current,
          { yPercent: -100, duration: 0.7, ease: "power4.inOut" },
          "<0.05"
        );
    },
    { scope: ref }
  );

  if (done) return null;

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[var(--v2-bg)]"
    >
      <div className="pl-inner flex flex-col items-center gap-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-[var(--v2-amber)]">
          Fauzan.R — Portfolio
        </p>
        <span
          ref={numRef}
          className="font-mono text-7xl font-bold tabular-nums tracking-tight md:text-8xl"
        >
          000
        </span>
        <div className="h-px w-44 bg-[var(--v2-line)]">
          <div className="pl-bar h-px origin-left scale-x-0 bg-[var(--v2-amber)]" />
        </div>
      </div>
    </div>
  );
};

export default Preloader;
