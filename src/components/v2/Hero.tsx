"use client";

import React, { useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile, INTRO_DELAY } from "./data";
import Magnetic from "./Magnetic";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const SplitLine = ({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) => (
  <span className="block overflow-hidden pb-[0.06em]">
    <span className={`block ${className}`}>
      {text.split("").map((c, i) => (
        <span key={i} className="hero-char inline-block will-change-transform">
          {c === " " ? " " : c}
        </span>
      ))}
    </span>
  </span>
);

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduce) return;

      const tl = gsap.timeline({
        delay: INTRO_DELAY,
        defaults: { ease: "power4.out" },
      });
      tl.from(
        ".hero-scene",
        { autoAlpha: 0, duration: 1.8, ease: "power2.out" },
        0.1
      )
        .from(
          ".hero-char",
          { yPercent: 115, duration: 1.1, stagger: 0.032 },
          0.25
        )
        .from(
          ".hero-fade",
          { y: 26, autoAlpha: 0, duration: 0.9, stagger: 0.12 },
          0.85
        );

      gsap.to(".hero-cue-arrow", {
        y: 7,
        repeat: -1,
        yoyo: true,
        duration: 0.8,
        ease: "sine.inOut",
      });

      // gentle exit parallax as the user scrolls away
      gsap.to(".hero-inner", {
        yPercent: -14,
        autoAlpha: 0.15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // the 3D scene pushes toward the viewer on scroll
      gsap.to(".hero-scene", {
        scale: 1.14,
        yPercent: 7,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-end overflow-hidden"
    >
      {/* 3D morphing constellation backdrop */}
      <div className="hero-scene absolute inset-0 will-change-transform">
        <HeroScene />
        {/* soft edges + text protection, scene stays the star */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_62%_38%,transparent_38%,var(--v2-bg)_96%)]" />
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-[rgba(6,8,26,0.85)] via-[rgba(6,8,26,0.3)] to-transparent lg:block" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[var(--v2-bg)] to-transparent" />
      </div>

      <div className="hero-inner v2-wrap relative z-10 pb-10 pt-40 sm:pb-14">
        <p className="hero-fade font-mono text-[11px] uppercase tracking-[0.35em] text-[var(--v2-amber)]">
          {profile.name} — {profile.location}
        </p>

        <h1 className="mt-5 text-[clamp(3.2rem,13vw,10rem)] font-extrabold leading-[0.92] tracking-[-0.03em]">
          <SplitLine text="FULLSTACK" />
          <SplitLine text="DEVELOPER" className="v2-outline" />
        </h1>

        <div className="hero-fade mt-8 flex flex-wrap items-end justify-between gap-8">
          <p className="max-w-md text-base font-light leading-relaxed text-[var(--v2-muted)] md:text-lg">
            I build complete web products solo — from interfaces that feel
            alive with GSAP and Three.js, down to the Express APIs and
            PostgreSQL data behind them.
          </p>
          <div className="flex flex-wrap gap-3">
            <Magnetic>
              <a
                href="#work"
                className="inline-block rounded-full border border-[var(--v2-line)] px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] text-[var(--v2-text)] transition-colors hover:border-[var(--v2-amber)] hover:text-[var(--v2-amber)]"
              >
                View selected work
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="inline-block rounded-full bg-[var(--v2-amber)] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#171006]"
              >
                Start a project
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="hero-fade mt-12 flex items-center justify-between gap-4 border-t border-[var(--v2-line)] pt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--v2-muted)]">
          <span className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--v2-amber)] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--v2-amber)]" />
            </span>
            {profile.availability}
          </span>
          <span className="hidden sm:block">{profile.coords}</span>
          <span className="flex items-center gap-2">
            Scroll <span className="hero-cue-arrow inline-block">↓</span>
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
