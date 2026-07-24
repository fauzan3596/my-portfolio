"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "./SectionHeading";
import { experiences } from "./data";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ExperienceSection = () => {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        return;
      gsap.set(".exp-row", { y: 44, autoAlpha: 0 });
      ScrollTrigger.batch(".exp-row", {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            stagger: 0.15,
            ease: "power3.out",
            overwrite: true,
          }),
      });
    },
    { scope: ref }
  );

  return (
    <section id="experience" ref={ref} className="v2-wrap py-28 md:py-36">
      <SectionHeading
        eyebrow="03 / Experience"
        title="Where I've worked."
        right="2022 — Now"
      />

      <div className="exp-list mt-14">
        {experiences.map((exp) => (
          <div
            key={exp.id}
            className="exp-row group grid gap-4 border-t border-[var(--v2-line)] py-8 transition-colors hover:bg-[rgba(11,16,42,0.5)] md:grid-cols-[200px_1fr] md:gap-10"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--v2-muted)] md:pt-1.5">
              {exp.duration}
              {exp.duration === "Present" && (
                <span className="ml-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--v2-amber)] align-middle" />
              )}
            </p>
            <div>
              <div className="flex items-center gap-4">
                {exp.icon ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={exp.icon}
                    alt={exp.name}
                    className="h-10 w-10 rounded-lg border border-[var(--v2-line)] bg-[var(--v2-panel)] object-contain p-1.5"
                  />
                ) : (
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--v2-line)] bg-[var(--v2-panel)] font-mono text-xs font-semibold text-[var(--v2-amber)]">
                    {exp.initials}
                  </span>
                )}
                <div>
                  <h3 className="text-lg font-semibold md:text-xl">
                    {exp.name}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--v2-amber)]">
                    {exp.pos}
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--v2-muted)]">
                {exp.desc}
              </p>
            </div>
          </div>
        ))}
        <div className="border-t border-[var(--v2-line)]" />
      </div>
    </section>
  );
};

export default ExperienceSection;
