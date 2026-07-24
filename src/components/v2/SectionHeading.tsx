"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Props = {
  eyebrow: string;
  title: string;
  right?: string;
};

const SectionHeading = ({ eyebrow, title, right }: Props) => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        return;

      // set initial state in JS so content stays visible without JS/GSAP
      gsap.set(".sh-word", { yPercent: 112 });
      gsap.set(".sh-item", { y: 24, autoAlpha: 0 });
      gsap.set(".sh-rule", { scaleX: 0, transformOrigin: "left center" });

      // onEnter also fires on refresh when the section is already past,
      // so headings can never get stuck hidden
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top 88%",
        once: true,
        onEnter: () => {
          gsap.to(".sh-rule", {
            scaleX: 1,
            duration: 1.1,
            ease: "power3.inOut",
            overwrite: true,
          });
          gsap.to(".sh-item", {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
            overwrite: true,
          });
          gsap.to(".sh-word", {
            yPercent: 0,
            duration: 1,
            stagger: 0.07,
            ease: "power4.out",
            overwrite: true,
          });
        },
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref}>
      <div className="sh-rule h-px w-full bg-[var(--v2-line)]" />
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-4">
        <p className="sh-item font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--v2-amber)]">
          {eyebrow}
        </p>
        {right && (
          <p className="sh-item font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--v2-muted)]">
            {right}
          </p>
        )}
      </div>
      <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
        {title.split(" ").map((word, i) => (
          <span
            key={i}
            className="mr-[0.28em] inline-block overflow-hidden pb-[0.1em] align-bottom last:mr-0"
          >
            <span className="sh-word inline-block will-change-transform">
              {word}
            </span>
          </span>
        ))}
      </h2>
    </div>
  );
};

export default SectionHeading;
