"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { myProjects } from "@/constants";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const splitTitle = (title: string) => {
  const [name, ...rest] = title.split(" - ");
  return { name, tagline: rest.join(" - ") };
};

const Work = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const videosRef = useRef<Array<HTMLVideoElement | null>>([]);

  // Only play the preview that's actually on screen. Autoplaying every clip at
  // once makes the browser juggle many simultaneous decoders; on real
  // devices/networks the ones that lose the race stall and jump back to the
  // start ("reset after a few frames"). Playing just the visible video keeps
  // each one smooth and buffered.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            const p = video.play();
            if (p && typeof p.catch === "function") p.catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.4 }
    );

    videosRef.current.forEach((v) => v && observer.observe(v));
    return () => observer.disconnect();
  }, []);

  useGSAP(
    (_, contextSafe) => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 1024px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { desktop, reduce } = ctx.conditions as {
            desktop: boolean;
            reduce: boolean;
          };

          if (desktop && !reduce) {
            const track = trackRef.current!;
            const dist = () => track.scrollWidth - window.innerWidth;

            gsap.to(track, {
              x: () => -dist(),
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                pin: true,
                scrub: 1,
                start: "top top",
                end: () => "+=" + dist(),
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  if (barRef.current) {
                    gsap.set(barRef.current, { scaleX: self.progress });
                  }
                },
              },
            });
          } else if (!reduce) {
            gsap.utils.toArray<HTMLElement>(".wk-panel").forEach((panel) => {
              gsap.from(panel, {
                y: 56,
                autoAlpha: 0,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: { trigger: panel, start: "top 85%", once: true },
              });
            });
          }
        }
      );

      // 3D tilt on the media frames, following the cursor
      const fine = window.matchMedia("(pointer: fine)").matches;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (fine && !reduced && contextSafe) {
        const cleanups: Array<() => void> = [];
        gsap.utils.toArray<HTMLElement>(".wk-media").forEach((el) => {
          gsap.set(el, { transformPerspective: 900 });
          const rx = gsap.quickTo(el, "rotationX", {
            duration: 0.5,
            ease: "power3",
          });
          const ry = gsap.quickTo(el, "rotationY", {
            duration: 0.5,
            ease: "power3",
          });
          const move = contextSafe((e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            rx(-py * 10);
            ry(px * 12);
          });
          const leave = contextSafe(() => {
            rx(0);
            ry(0);
          });
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          });
        });
        return () => cleanups.forEach((fn) => fn());
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-hidden py-28 md:py-36 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0"
    >
      <div className="v2-wrap">
        <div className="h-px w-full bg-[var(--v2-line)]" />
        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--v2-amber)]">
            02 / Selected Work
          </p>
          <p className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--v2-muted)] lg:block">
            Scroll to explore — 001 → 00{myProjects.length}
          </p>
        </div>
        <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
          Things I&apos;ve shipped.
        </h2>
      </div>

      <div
        ref={trackRef}
        className="mt-12 flex flex-col gap-20 lg:mt-14 lg:flex-row lg:flex-nowrap lg:gap-0 lg:pl-[max(1.25rem,calc((100vw-1200px)/2+2rem))] lg:will-change-transform"
      >
        {myProjects.map((project, i) => {
          const { name, tagline } = splitTitle(project.title);
          return (
            <article
              key={project.title}
              className="wk-panel v2-wrap lg:w-[82vw] lg:max-w-[1080px] lg:flex-shrink-0 lg:px-0 lg:pr-20"
            >
              <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
                <div>
                  <p className="font-mono text-sm tracking-[0.3em] text-[var(--v2-amber)]">
                    00{i + 1}
                  </p>
                  <h3 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                    {name}
                  </h3>
                  {tagline && (
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--v2-muted)]">
                      {tagline}
                    </p>
                  )}
                  <p className="mt-5 text-sm leading-relaxed text-[var(--v2-muted)] md:text-base">
                    {project.desc}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag.id}
                        className="flex items-center gap-2 rounded-full border border-[var(--v2-line)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--v2-muted)]"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={tag.path}
                          alt=""
                          className="h-3.5 w-3.5 object-contain"
                        />
                        {tag.name}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--v2-amber)] transition-opacity hover:opacity-70"
                  >
                    Visit live site <span aria-hidden>↗</span>
                  </a>
                </div>

                <div className="wk-media overflow-hidden rounded-xl border border-[var(--v2-line)] bg-[var(--v2-panel)] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] will-change-transform">
                  <div className="flex items-center gap-1.5 border-b border-[var(--v2-line)] px-4 py-2.5">
                    <span className="h-2 w-2 rounded-full bg-[var(--v2-coral)] opacity-70" />
                    <span className="h-2 w-2 rounded-full bg-[var(--v2-amber)] opacity-70" />
                    <span className="h-2 w-2 rounded-full bg-[var(--v2-violet)] opacity-70" />
                    <span className="ml-3 truncate font-mono text-[10px] text-[var(--v2-muted)]">
                      {project.href.replace("https://", "")}
                    </span>
                  </div>
                  <video
                    ref={(el) => {
                      videosRef.current[i] = el;
                    }}
                    src={project.texture}
                    muted
                    loop
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="aspect-video w-full object-cover"
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="v2-wrap mt-12 hidden lg:block">
        <div className="h-px w-full bg-[var(--v2-line)]">
          <div
            ref={barRef}
            className="h-px origin-left scale-x-0 bg-[var(--v2-amber)]"
          />
        </div>
      </div>
    </section>
  );
};

export default Work;
