"use client";

import { useEffect, useRef, type FocusEvent, type ReactNode } from "react";

const CUBES = [
  { left: "6%", top: "14%", size: 90, speed: 1 },
  { left: "82%", top: "74%", size: 130, speed: -0.7 },
  { left: "46%", top: "84%", size: 54, speed: 1.6 },
];

const FACES = [
  "rotateY(0deg)",
  "rotateY(90deg)",
  "rotateY(180deg)",
  "rotateY(-90deg)",
  "rotateX(90deg)",
  "rotateX(-90deg)",
];

function Cube({ left, top, size, speed }: (typeof CUBES)[number]) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute [perspective:600px]"
      style={{ left, top, width: size, height: size }}
    >
      <div
        className="relative h-full w-full [transform-style:preserve-3d]"
        style={{
          transform: `rotateX(calc(var(--spin, 0deg) * ${speed} - 20deg)) rotateY(calc(var(--spin, 0deg) * ${speed * 1.4} + 30deg))`,
        }}
      >
        {FACES.map((face) => (
          <div
            key={face}
            className="absolute inset-0 border border-accent/50 bg-accent/5"
            style={{ transform: `${face} translateZ(${size / 2}px)` }}
          />
        ))}
      </div>
    </div>
  );
}

// Vertical scrolling moves the view along a zigzag: left across the first row,
// down to the second, then right across it.
export default function ZigzagScroll({ first, second }: { first: ReactNode; second: ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  // horizontal and vertical distance the view travels, in pixels
  const travel = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;
    let frame = 0;

    const update = () => {
      const { x, y } = travel.current;
      const p = Math.max(0, Math.min(-wrap.getBoundingClientRect().top, 2 * x + y));
      const viewX = p < x ? x - p : p < x + y ? 0 : p - x - y;
      const viewY = Math.max(0, Math.min(p - x, y));
      track.style.transform = `translate3d(${-viewX}px, ${-viewY}px, 0)`;

      // cards turn towards the middle of the screen and sink back as they leave it
      const view = track.parentElement!;
      const width = view.clientWidth;
      track.querySelectorAll<HTMLElement>("[data-tilt]").forEach((card) => {
        const centre = card.offsetLeft + card.offsetWidth / 2 - viewX;
        const side = Math.max(-1, Math.min((centre - width / 2) / (width * 0.75), 1));
        const inSecond = card.offsetTop >= y;
        const lean = Math.max(-1, Math.min((Number(inSecond) * y - viewY) / y, 1));
        const depth = Math.max(Math.abs(side), Math.abs(lean));
        card.style.transform = `perspective(1400px) translateZ(${-220 * depth}px) rotateY(${-32 * side}deg) rotateX(${-24 * lean}deg)`;
      });
      // the background cubes spin with the scroll
      view.style.setProperty("--spin", `${p * 0.12}deg`);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const measure = () => {
      const view = track.parentElement!;
      const x = Math.max(0, track.offsetWidth - view.clientWidth);
      const y = view.clientHeight;
      travel.current = { x, y };
      wrap.style.height = `${2 * x + y + view.clientHeight}px`;
      update();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(track.parentElement!);
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // keyboard users: scroll to wherever the focused card is on the path
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    const card = e.target as HTMLElement;
    if (!wrap || !track || !card.matches(":focus-visible")) return;
    const { x, y } = travel.current;
    const centre = card.offsetLeft + card.offsetWidth / 2;
    const viewX = Math.max(0, Math.min(centre - track.parentElement!.clientWidth / 2, x));
    const inSecond = card.offsetTop >= y;
    const top = wrap.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (inSecond ? x + y + viewX : x - viewX) });
  };

  return (
    <div ref={wrapRef} className="relative">
      <div className="sticky top-0 h-dvh overflow-clip">
        {CUBES.map((cube) => (
          <Cube key={cube.left} {...cube} />
        ))}
        <div ref={trackRef} onFocus={onFocus} className="relative w-max min-w-full will-change-transform">
          {/* reversed so the first project sits at the right, where the path starts */}
          <div className="flex h-dvh flex-row-reverse items-center gap-6 px-[8vw] pt-16">{first}</div>
          <div className="flex h-dvh items-center gap-6 px-[8vw] pt-16">{second}</div>
        </div>
      </div>
    </div>
  );
}
