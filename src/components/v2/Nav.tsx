"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { navLinks } from "./data";
import Magnetic from "./Magnetic";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Nav = () => {
  const navRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      ScrollTrigger.create({
        start: 60,
        end: "max",
        toggleClass: { targets: navRef.current, className: "v2-nav-scrolled" },
      });

      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.from(navRef.current, {
          yPercent: -100,
          autoAlpha: 0,
          duration: 0.9,
          delay: 0.2,
          ease: "power3.out",
        });
      }
    },
    { scope: navRef }
  );

  return (
    <header
      ref={navRef}
      className="v2-nav fixed inset-x-0 top-0 z-50"
    >
      <div className="v2-wrap flex h-16 items-center justify-between">
        <a
          href="#home"
          className="font-mono text-sm font-semibold tracking-widest text-[var(--v2-text)]"
        >
          FAUZAN<span className="text-[var(--v2-amber)]">.R</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--v2-muted)] transition-colors hover:text-[var(--v2-text)]"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <Magnetic strength={0.3}>
          <a
            href="#contact"
            className="inline-block rounded-full bg-[var(--v2-amber)] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-[#171006]"
          >
            Hire me
          </a>
        </Magnetic>
      </div>
    </header>
  );
};

export default Nav;
