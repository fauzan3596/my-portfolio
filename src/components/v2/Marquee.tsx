"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const WORDS = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "PostgreSQL",
  "Supabase",
  "Three.js",
  "GSAP",
  "TypeScript",
  "Tailwind",
  "Firebase",
];

const Strip = () => (
  <div className="flex shrink-0 items-center">
    {WORDS.map((w, i) => (
      <React.Fragment key={w}>
        <span
          className={`px-5 text-[clamp(2.4rem,5.5vw,4.5rem)] font-extrabold uppercase tracking-tight ${
            i % 2 ? "v2-outline" : ""
          }`}
        >
          {w}
        </span>
        <span className="px-2 text-2xl text-[var(--v2-amber)]">✦</span>
      </React.Fragment>
    ))}
  </div>
);

const Marquee = () => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        return;

      gsap.to(".mq-track", {
        xPercent: -50,
        ease: "none",
        duration: 26,
        repeat: -1,
      });

      // skew with scroll velocity so the strip feels physical
      const skewTo = gsap.quickTo(".mq-track", "skewX", {
        duration: 0.5,
        ease: "power3",
      });
      ScrollTrigger.create({
        onUpdate: (self) => {
          skewTo(gsap.utils.clamp(-10, 10, self.getVelocity() / -350));
        },
      });
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      aria-hidden
      className="relative -rotate-2 overflow-hidden border-y border-[var(--v2-line)] bg-[var(--v2-bg)] py-5"
    >
      <div className="mq-track flex w-max will-change-transform">
        <Strip />
        <Strip />
      </div>
    </div>
  );
};

export default Marquee;
