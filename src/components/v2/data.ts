// hero intro waits for the preloader overlay to start lifting
export const INTRO_DELAY = 1.4;

export const profile = {
  name: "Muhammad Fauzan Ramadhan",
  shortName: "Fauzan Ramadhan",
  role: "Fullstack Developer",
  company: "ParagonCorp",
  location: "Jakarta, Indonesia",
  coords: "6°12′S / 106°49′E",
  email: "fauzan3596@gmail.com",
  availability: "Available for freelance",
};

// TODO: replace the hrefs below with your real profile URLs.
export const socials = [
  { name: "GitHub", href: "https://github.com/fauzan3596/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/mfauzanrmd/" },
  { name: "Instagram", href: "https://www.instagram.com/mfauzanrmd/" },
];

export const navLinks = [
  { name: "Profile", href: "#about" },
  { name: "Work", href: "#work" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

// personal dossier shown in the Profile section
export const facts = [
  { label: "Role", value: "Fullstack Developer" },
  { label: "Currently", value: "ParagonCorp" },
  { label: "Base", value: "Jakarta, ID — GMT+7" },
  { label: "Education", value: "Hacktiv8 Bootcamp" },
  { label: "Focus", value: "Fullstack apps, APIs & data" },
  { label: "Status", value: "Open for freelance" },
];

export const stats = [
  { value: "2022", label: "Writing production code since" },
  { value: "07", label: "Projects shipped & live" },
  { value: "15", label: "Technologies in the stack" },
  { value: "GMT+7", label: "Jakarta — async-friendly, any timezone" },
];

export const techSheet = [
  { name: "TypeScript", category: "Language", icon: "/assets/tech/typescript.png" },
  { name: "JavaScript", category: "Language", icon: "/assets/tech/javascript.png" },
  { name: "React JS", category: "UI Library", icon: "/assets/tech/reactjs.png" },
  { name: "Next JS", category: "Fullstack", icon: "/assets/tech/nextjs.png" },
  { name: "Node.js", category: "Runtime", icon: "/assets/tech/nodejs.svg" },
  { name: "Express", category: "Backend / API", icon: "/assets/tech/express.svg" },
  { name: "PostgreSQL", category: "Database", icon: "/assets/tech/postgresql.svg" },
  { name: "Supabase", category: "Backend / DB", icon: "/assets/tech/supabase.svg" },
  { name: "Firebase", category: "Backend", icon: "/assets/tech/firebase.svg" },
  { name: "Three JS", category: "3D / WebGL", icon: "/assets/tech/threejs.png" },
  { name: "Redux Toolkit", category: "State", icon: "/assets/tech/redux.png" },
  { name: "Tailwind CSS", category: "Styling", icon: "/assets/tech/tailwind.png" },
  { name: "Bootstrap", category: "Styling", icon: "/assets/tech/bootstrap.png" },
  { name: "HTML", category: "Markup", icon: "/assets/tech/html.png" },
  { name: "CSS", category: "Styling", icon: "/assets/tech/css.png" },
];

export const services = [
  {
    id: "01",
    title: "Fullstack web apps",
    desc: "Dashboards, e-commerce and internal tools — React/Next.js interfaces wired to my own Express APIs, auth and PostgreSQL data. One developer, from first sketch to production.",
    stack: "Next.js · Express · PostgreSQL",
  },
  {
    id: "02",
    title: "APIs, auth & databases",
    desc: "REST APIs, authentication and data modelling with Node.js and Express on PostgreSQL — or shipped fast on Supabase and Firebase when speed matters.",
    stack: "Node.js · Express · Supabase",
  },
  {
    id: "03",
    title: "Websites & landing pages",
    desc: "Marketing sites, portfolios and campaign pages built with Next.js — fast, responsive and SEO-ready from day one.",
    stack: "Next.js · Tailwind · Vercel",
  },
  {
    id: "04",
    title: "3D & motion experiences",
    desc: "Three.js scenes, GSAP animation and micro-interactions that make a product feel alive — like this page.",
    stack: "Three.js · GSAP · R3F",
  },
];

// v2 experience timeline — newest first
export const experiences = [
  {
    id: 1,
    name: "ParagonCorp",
    pos: "Fullstack Developer",
    duration: "Present",
    desc: "Building and shipping web products end to end, solo — from React/Next.js interfaces down to Express APIs and PostgreSQL/Supabase data, going from zero to production fast with an AI-assisted engineering workflow.",
    icon: "/assets/company/logo-paragon.png",
    initials: "PG",
  },
  {
    id: 2,
    name: "Hacktiv8 Bootcamp",
    pos: "Frontend Developer",
    duration: "Sep 2024 — Jan 2025",
    desc: "Intensive training in modern frontend development — React, JavaScript and CSS — shipping multiple projects under real deadlines while sharpening teamwork and problem-solving.",
    icon: "/assets/company/hacktiv.png",
    initials: "H8",
  },
  {
    id: 3,
    name: "PT Integra Solusi Mandiri",
    pos: "Software Developer Intern",
    duration: "Jan 2022 — Jul 2022",
    desc: "Developed an internal mobile app to improve company operations — architecture, feature implementation and testing, hands-on from start to finish.",
    icon: "/assets/company/ism.png",
    initials: "IS",
  },
];
