"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "./SectionHeading";
import { services } from "./data";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Services = () => {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        return;

      gsap.set(".svc-card", { y: 48, autoAlpha: 0 });
      // batch fires onEnter even for cards already in/past view on refresh,
      // so the section can never end up permanently empty
      ScrollTrigger.batch(".svc-card", {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            overwrite: true,
          }),
      });
    },
    { scope: ref }
  );

  return (
    <section id="services" ref={ref} className="v2-wrap py-28 md:py-36">
      <SectionHeading
        eyebrow="04 / Services"
        title="What I can build for you."
        right="Freelance — open"
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {services.map((s) => (
          <div
            key={s.id}
            className="svc-card group flex flex-col rounded-xl border border-[var(--v2-line)] bg-[var(--v2-panel)] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--v2-amber)]"
          >
            <p className="font-mono text-[11px] tracking-[0.3em] text-[var(--v2-muted)] transition-colors group-hover:text-[var(--v2-amber)]">
              {s.id}
            </p>
            <h3 className="mt-8 text-xl font-semibold leading-snug md:mt-12">
              {s.title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--v2-muted)]">
              {s.desc}
            </p>
            <p className="mt-8 border-t border-[var(--v2-line)] pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--v2-muted)]">
              {s.stack}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
