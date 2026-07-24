"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import emailjs from "@emailjs/browser";
import { profile, socials } from "./data";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SERVICE_ID = process.env.NEXT_PUBLIC_SERVICE_ID || "default_service_id";
const TEMPLATE_ID =
  process.env.NEXT_PUBLIC_TEMPLATE_ID || "default_template_id";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_KEY || "default_public_key";

type Status = "idle" | "sending" | "sent" | "error";

const ContactSection = () => {
  const ref = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const [jktTime, setJktTime] = useState("--:--:--");

  useEffect(() => {
    const tick = () =>
      setJktTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "Asia/Jakarta",
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        return;
      gsap.set(".ct-reveal", { y: 44, autoAlpha: 0 });
      ScrollTrigger.batch(".ct-reveal", {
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: formData.name,
          to_name: profile.shortName,
          from_email: formData.email,
          to_email: profile.email,
          message: formData.message,
        },
        PUBLIC_KEY
      );
      setStatus("sent");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section id="contact" ref={ref} className="relative py-28 md:py-36">
      <div className="v2-wrap">
        <div className="h-px w-full bg-[var(--v2-line)]" />
        <p className="ct-reveal mt-5 font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--v2-amber)]">
          05 / Contact
        </p>

        <h2 className="ct-reveal mt-6 text-[clamp(2.6rem,8.5vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
          <span className="block">HAVE A PROJECT</span>
          <span className="v2-outline block">IN MIND?</span>
        </h2>

        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          <div className="ct-reveal">
            <p className="max-w-md text-base leading-relaxed text-[var(--v2-muted)] md:text-lg">
              Tell me what you&apos;re building — a landing page, a fullstack
              web app or a 3D experience. I usually reply within 24 hours.
            </p>

            <button
              onClick={copyEmail}
              className="mt-8 flex items-center gap-3 font-mono text-sm text-[var(--v2-text)] transition-colors hover:text-[var(--v2-amber)] md:text-base"
            >
              {profile.email}
              <span className="rounded-full border border-[var(--v2-line)] px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-[var(--v2-muted)]">
                {copied ? "Copied ✓" : "Copy"}
              </span>
            </button>

            <div className="mt-10 space-y-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--v2-muted)]">
              <p className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--v2-amber)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--v2-amber)]" />
                </span>
                {profile.availability} — {profile.location}
              </p>
              <p>
                Local time —{" "}
                <span className="tabular-nums text-[var(--v2-text)]">
                  {jktTime}
                </span>{" "}
                WIB
              </p>
            </div>

            <ul className="mt-12 border-t border-[var(--v2-line)]">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between border-b border-[var(--v2-line)] py-4 font-mono text-xs uppercase tracking-[0.2em] text-[var(--v2-muted)] transition-colors hover:text-[var(--v2-amber)]"
                  >
                    {s.name}
                    <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="ct-reveal flex flex-col gap-5">
            <label className="flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--v2-muted)]">
                Your name
              </span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="e.g. John Doe"
                className="v2-input"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--v2-muted)]">
                Your email
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="e.g. john@company.com"
                className="v2-input"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--v2-muted)]">
                About the project
              </span>
              <textarea
                rows={5}
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Goals, timeline, budget — anything helps."
                className="v2-input resize-none"
              />
            </label>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-full bg-[var(--v2-amber)] px-8 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#171006] transition-transform hover:scale-105 disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send message"}
              </button>
              {status === "sent" && (
                <p className="font-mono text-xs text-[var(--v2-amber)]">
                  Message sent — thank you, talk soon.
                </p>
              )}
              {status === "error" && (
                <p className="font-mono text-xs text-[var(--v2-coral)]">
                  Something went wrong — email me directly instead.
                </p>
              )}
            </div>
          </form>
        </div>

        <footer className="mt-28 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--v2-line)] pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--v2-muted)]">
          <p>© 2026 {profile.shortName} — {profile.location}</p>
          <p className="hidden sm:block">Next.js · GSAP · Three.js</p>
          <a
            href="#home"
            className="transition-colors hover:text-[var(--v2-amber)]"
          >
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
};

export default ContactSection;
