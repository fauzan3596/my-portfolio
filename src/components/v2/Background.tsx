"use client";

import dynamic from "next/dynamic";

// three.js stays out of the first-load bundle; the preloader covers the gap
const SpaceBackground = dynamic(() => import("./SpaceBackground"), {
  ssr: false,
});

export default function Background() {
  return <SpaceBackground />;
}
