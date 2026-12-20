"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ProjectCard } from "@/components/WorkGallery";
import LivePreview from "@/components/LivePreview";
import { PROJECTS, UNDER_CONSTRUCTION, type Project } from "@/lib/projects";
import { SITE_EMAIL, STATS } from "@/lib/site";

const ITEMS = [...PROJECTS.filter((p) => !p.hidden), ...UNDER_CONSTRUCTION].filter(
  (p) => p.url !== "/demos/corridor",
);
const SIDES = ["left", "right", "floor", "ceiling"] as const;
type Side = (typeof SIDES)[number];

// how much page scrolling it takes to walk from one project to the next
const STEP_VH = 0.7;

const QUERY = "(min-width: 768px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)";
function subscribe(onChange: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const GRID =
  "linear-gradient(to right, rgba(190,165,255,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(190,165,255,0.28) 1px, transparent 1px)";

type Size = { w: number; h: number };

// where each surface of the corridor sits; `depth` is how far it reaches away
function wallStyle(side: Side, { w, h }: Size, depth: number): React.CSSProperties {
  if (side === "left")
    return { left: 0, top: 0, width: depth, height: h, transformOrigin: "left center", transform: "rotateY(90deg)" };
  if (side === "right")
    return { right: 0, top: 0, width: depth, height: h, transformOrigin: "right center", transform: "rotateY(-90deg)" };
  if (side === "floor")
    return { left: 0, bottom: 0, width: w, height: depth, transformOrigin: "center bottom", transform: "rotateX(90deg)" };
  return { left: 0, top: 0, width: w, height: depth, transformOrigin: "center top", transform: "rotateX(-90deg)" };
}

function frameStyle(side: Side, { w, h }: Size, z: number): React.CSSProperties {
  const onWall = side === "left" || side === "right";
  const width = onWall ? Math.min(w * 0.55, h * 1.1) : Math.min(w * 0.46, h * 0.85);
  const height = width / 1.6;
  const base: React.CSSProperties = { width, height };
  if (side === "left")
    return { ...base, left: 1, top: (h - height) / 2, transformOrigin: "left center", transform: `translateZ(${z}px) rotateY(90deg)` };
  if (side === "right")
    return { ...base, right: 1, top: (h - height) / 2, transformOrigin: "right center", transform: `translateZ(${z}px) rotateY(-90deg)` };
  if (side === "floor")
    return { ...base, left: (w - width) / 2, bottom: 1, transformOrigin: "center bottom", transform: `translateZ(${z}px) rotateX(90deg)` };
  return { ...base, left: (w - width) / 2, top: 1, transformOrigin: "center top", transform: `translateZ(${z}px) rotateX(-90deg)` };
}

function Details({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      data-lenis-prevent
      className="m-auto w-[min(92vw,900px)] rounded-2xl border border-accent/50 bg-[#101012] p-0 text-foreground backdrop:bg-black/80"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0d0820]">
        {project.image && <img src={project.image} alt="" className="h-full w-full object-cover object-top" />}
        {project.live && project.url && <LivePreview url={project.url} name={project.name} />}
      </div>
      <div className="flex flex-wrap items-end justify-between gap-4 p-6">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-widest text-accent-soft uppercase">
            {project.categories.join(" · ")}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">{project.name}</h2>
          <p className="mt-1 text-sm text-muted">{project.summary}</p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="cursor-pointer rounded-full border border-border px-5 py-2.5 text-sm"
          >
            Close
          </button>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white"
            >
              Visit ↗
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}

export default function Corridor() {
  const immersive = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
  const [size, setSize] = useState<Size>({ w: 0, h: 0 });
  // position along the corridor, counted in projects
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState<Project | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!immersive) return;
    let frame = 0;
    const update = () => {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const walked = -wrap.getBoundingClientRect().top / (window.innerHeight * STEP_VH);
      // one step past the last project, for the closing message
      setAt(Math.max(0, Math.min(walked, ITEMS.length)));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      setSize({ w: document.documentElement.clientWidth, h: window.innerHeight });
      onScroll();
    };
    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [immersive]);

  const goTo = (i: number) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const top = wrap.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + i * window.innerHeight * STEP_VH, behavior: "smooth" });
  };

  if (!immersive) {
    return (
      <div className="mx-auto max-w-6xl px-6 pt-28 pb-24">
        <h1 className="text-center text-3xl font-semibold tracking-tight">Project Labs X gallery</h1>
        <p className="mx-auto mt-4 max-w-md text-center text-muted">
          The 3D walk-through needs a larger screen with motion turned on. Here is the same work.
        </p>
        <div className="mt-10 flex flex-wrap gap-6">
          {ITEMS.map((project) => (
            <ProjectCard key={project.name} project={project} featured={false} className="w-full sm:w-[calc(50%-0.75rem)]" />
          ))}
        </div>
      </div>
    );
  }

  const { w } = size;
  const cell = Math.max(80, w / 9);
  const depth = cell * 28;
  const spacing = w * 0.42;
  const camera = at * spacing;
  const shift = camera % cell;
  const current = Math.min(Math.round(at), ITEMS.length - 1);
  const atEnd = at > ITEMS.length - 0.5;
  const started = at > 0.35;

  return (
    <div ref={wrapRef} style={{ height: `${(ITEMS.length * STEP_VH + 1) * 100}vh` }}>
      <div className="sticky top-0 h-dvh overflow-clip bg-[#050308]">
        {w > 0 && (
          <div className="absolute inset-0" style={{ perspective: w * 0.55 }}>
            {SIDES.map((side) => (
              <div key={side} aria-hidden="true" className="absolute overflow-hidden" style={wallStyle(side, size, depth)}>
                {/* the grid slides towards the viewer as the camera moves */}
                <div
                  className="absolute"
                  style={{
                    inset: -cell,
                    backgroundImage: GRID,
                    backgroundSize: `${cell}px ${cell}px`,
                    transform: {
                      left: `translateX(${-shift}px)`,
                      right: `translateX(${shift}px)`,
                      floor: `translateY(${shift}px)`,
                      ceiling: `translateY(${-shift}px)`,
                    }[side],
                  }}
                />
              </div>
            ))}

            {ITEMS.map((project, i) => {
              const z = camera - (i * spacing + w * 0.12);
              // skip what is behind the viewer or lost in the dark
              if (z > w * 0.5 || z < -depth * 0.75) return null;
              const fade = Math.max(0.12, 1 + z / (depth * 0.6));
              return (
                <button
                  key={project.name}
                  type="button"
                  tabIndex={-1}
                  onClick={() => setOpen(project)}
                  aria-label={`Open ${project.name}`}
                  className="absolute cursor-pointer border border-accent/70 bg-[#101012] shadow-[0_0_60px_rgba(124,58,237,0.55)]"
                  style={{ ...frameStyle(SIDES[i % SIDES.length], size, z), opacity: Math.min(1, fade) }}
                >
                  {project.image ? (
                    <img src={project.image} alt="" className="h-full w-full object-cover object-top" />
                  ) : (
                    <span className="text-3xl font-black">{project.name}</span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* darkness at the far end of the corridor */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,#050308_4%,transparent_30%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/90 to-transparent" />

        <div
          className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-500 ${started ? "opacity-0" : "opacity-100"}`}
        >
          <div className="rounded-3xl bg-black/75 px-10 py-8 backdrop-blur-md">
            <p className="font-mono text-xs tracking-[0.3em] text-accent-soft">PROJECT-LABSX</p>
            <h1 className="mt-3 text-5xl font-black tracking-tight">Step inside the lab.</h1>
            <p className="mx-auto mt-4 max-w-md text-muted">
              Brands, websites, apps and AI, built end to end in Kozhikode, Kerala. Scroll to walk
              through our work.
            </p>
          </div>
        </div>

        {started && !atEnd && (
          <div className="absolute bottom-8 left-8 max-w-md">
            <p className="font-mono text-xs text-accent-soft">
              {String(current + 1).padStart(2, "0")} / {ITEMS.length} · {ITEMS[current].categories.join(" · ")}
            </p>
            <h2 className="mt-2 text-5xl font-black tracking-tight">{ITEMS[current].name}</h2>
            <p className="mt-2 text-sm text-muted">{ITEMS[current].summary}</p>
            <button
              type="button"
              onClick={() => setOpen(ITEMS[current])}
              className="mt-4 cursor-pointer rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white"
            >
              View project
            </button>
          </div>
        )}

        {atEnd && (
          <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
            <div className="rounded-3xl border border-accent/50 bg-black/85 px-12 py-10 backdrop-blur-md">
              <h2 className="text-4xl font-black tracking-tight">Your project could hang here.</h2>
              <dl className="mt-6 flex justify-center gap-10">
                {STATS.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse">
                    <dt className="text-sm text-muted">{stat.label}</dt>
                    <dd className="text-3xl font-semibold text-accent">{stat.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex justify-center gap-3">
                <a href={`mailto:${SITE_EMAIL}`} className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white">
                  Start a project
                </a>
                <Link href="/work" className="rounded-full border border-border px-6 py-3 text-sm font-medium">
                  See all work
                </Link>
              </div>
            </div>
          </div>
        )}

        <nav aria-label="Projects" className="absolute top-1/2 right-5 flex -translate-y-1/2 flex-col items-end gap-1">
          {ITEMS.map((project, i) => (
            <button
              key={project.name}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to ${project.name}`}
              title={project.name}
              className={`cursor-pointer rounded bg-black/60 px-1.5 font-mono text-[11px] ${i === current && !atEnd ? "text-white" : "text-muted/60 hover:text-white"}`}
            >
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
        </nav>
      </div>

      {open && <Details project={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
