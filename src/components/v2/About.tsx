"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "./SectionHeading";
import { facts, stats, techSheet } from "./data";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const About = () => {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        return;

      // batched reveals fire even when elements are already past the
      // trigger on refresh — nothing can stay stuck hidden
      const groups: Array<[string, gsap.TweenVars]> = [
        [".about-copy", { y: 40, autoAlpha: 0 }],
        [".about-fact", { y: 24, autoAlpha: 0 }],
        [".about-stat", { y: 30, autoAlpha: 0 }],
        [".tech-row", { x: -28, autoAlpha: 0 }],
      ];
      groups.forEach(([sel, from]) => {
        gsap.set(sel, from);
        ScrollTrigger.batch(sel, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              x: 0,
              y: 0,
              autoAlpha: 1,
              duration: 0.8,
              stagger: 0.08,
              ease: "power3.out",
              overwrite: true,
            }),
        });
      });
    },
    { scope: ref }
  );

  return (
    <section id="about" ref={ref} className="v2-wrap py-28 md:py-36">
      <SectionHeading
        eyebrow="01 / Profile"
        title="Products that feel alive."
        right="Jakarta, ID"
      />

      <div className="mt-14 grid gap-16 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="about-copy text-2xl font-light leading-snug md:text-3xl">
            I&apos;m <span className="text-[var(--v2-amber)]">Fauzan</span> — a
            fullstack developer who sweats the details most people skip: the
            easing of a hover, the weight of a page load, the moment a 3D
            scene answers your cursor.
          </p>
          <p className="about-copy mt-6 max-w-xl text-base leading-relaxed text-[var(--v2-muted)]">
            I take products from first sketch to production on my own —
            pixel-perfect frontends in React and Next.js, wired to Express
            APIs, PostgreSQL and Supabase that make them real. Trained at
            Hacktiv8, now shipping fullstack apps from zero at ParagonCorp
            with an AI-assisted workflow, and open for freelance work with
            clients anywhere.
          </p>

          {/* personal dossier */}
          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[var(--v2-line)] bg-[var(--v2-line)] sm:grid-cols-3">
            {facts.map((f) => (
              <div
                key={f.label}
                className="about-fact group bg-[var(--v2-panel)] p-4 transition-colors hover:bg-[#101736]"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--v2-muted)] transition-colors group-hover:text-[var(--v2-amber)]">
                  {f.label}
                </p>
                <p className="mt-1.5 text-sm font-medium text-[var(--v2-text)]">
                  {f.value}
                </p>
              </div>
            ))}
          </div>

          <div className="about-stats mt-12">
            {stats.map((s) => (
              <div
                key={s.label}
                className="about-stat flex items-baseline justify-between gap-6 border-t border-[var(--v2-line)] py-5"
              >
                <span className="font-mono text-3xl font-semibold text-[var(--v2-text)] md:text-4xl">
                  {s.value}
                </span>
                <span className="text-right font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--v2-muted)]">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="tech-sheet">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--v2-muted)]">
            Stack — spec sheet
          </p>
          <ul className="border-t border-[var(--v2-line)]">
            {techSheet.map((t, i) => (
              <li
                key={t.name}
                className="tech-row group flex items-center gap-4 border-b border-[var(--v2-line)] py-3"
              >
                <span className="w-7 font-mono text-[11px] text-[var(--v2-muted)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.icon}
                  alt=""
                  className="h-6 w-6 object-contain opacity-60 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                />
                <span className="text-sm font-medium">{t.name}</span>
                <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--v2-muted)] transition-colors group-hover:text-[var(--v2-amber)]">
                  {t.category}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
