"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

// Site-wide smooth scrolling. Native scrolling is kept for reduced motion.
export default function SmoothScroll() {
  return <ReactLenis root options={{ autoRaf: true, lerp: 0.09, respectReducedMotion: true }} />;
}
