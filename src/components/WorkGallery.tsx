"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import LivePreview from "@/components/LivePreview";
import ZigzagScroll from "@/components/ZigzagScroll";
import { CATEGORIES, PROJECTS, type Project } from "@/lib/projects";

// the zigzag needs a reasonably large screen and motion turned on
const ZIGZAG_QUERY =
  "(min-width: 768px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(ZIGZAG_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function ProjectCard({
  project,
  featured,
  className,
}: {
  project: Project;
  featured: boolean;
  className: string;
}) {
  const Card = project.url ? "a" : "div";

  return (
    <Card
      {...(project.url ? { href: project.url, target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group overflow-hidden rounded-2xl border border-border bg-[#101012] transition duration-300 hover:-translate-y-1 hover:border-accent ${
        className
      }`}
    >
      <div className={`relative overflow-hidden bg-[#0d0820] ${featured ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
        {project.image ? (
          <Image
            src={project.image}
            alt={`Screenshot of ${project.name}`}
            fill
            sizes={featured ? "(min-width: 1152px) 1104px, 100vw" : "(min-width: 768px) 720px, 100vw"}
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[radial-gradient(closest-side,rgba(124,58,237,0.45),transparent)] px-6 text-center text-3xl font-black tracking-tight">
            {project.name}
          </div>
        )}
        {project.live && project.url && <LivePreview url={project.url} name={project.name} />}
      </div>
      <div className="flex items-start justify-between gap-4 p-6">
        <div>
          <p className="text-xs font-medium tracking-widest text-accent-soft uppercase">
            {project.categories.join(" · ")}
          </p>
          <h3 className={`mt-2 font-semibold tracking-tight ${featured ? "text-2xl" : "text-lg"}`}>
            {project.name}
          </h3>
          <p className="mt-1 text-sm text-muted">{project.summary}</p>
        </div>
        {project.url && <span className="shrink-0 text-sm font-medium text-accent-soft">Visit ↗</span>}
      </div>
    </Card>
  );
}

export default function WorkGallery() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const topRef = useRef<HTMLDivElement>(null);
  const wide = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(ZIGZAG_QUERY).matches,
    () => false,
  );
  const shown = PROJECTS.filter((p) => !p.hidden).filter((p) => filter === "All" || p.categories.includes(filter));
  // too few cards to fill two rows: show them as a grid
  const zigzag = wide && shown.length >= 5;
  const half = Math.ceil(shown.length / 2);

  const card = (project: Project) => (
    // the wrapper takes the 3D tilt, so the card keeps its own hover effect
    <div key={project.name} data-tilt className="flex w-[min(70vw,720px,90vh)] shrink-0">
      <ProjectCard project={project} featured={false} className="w-full" />
    </div>
  );

  return (
    <div>
      <div ref={topRef} className="relative z-10 flex scroll-mt-28 flex-wrap justify-center gap-2 px-6">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            onClick={() => {
              setFilter(category);
              // restart the path from the beginning
              if (topRef.current && topRef.current.getBoundingClientRect().top < 0) {
                topRef.current.scrollIntoView();
              }
            }}
            className={`cursor-pointer rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
              filter === category
                ? "border-accent bg-accent text-white"
                : "border-border text-muted hover:text-foreground"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {zigzag ? (
        // pulled up so the first cards sit close under the filters
        <div className="-mt-[8vh]">
          <ZigzagScroll
            key={filter}
            first={shown.slice(0, half).map(card)}
            second={shown.slice(half).map(card)}
          />
        </div>
      ) : (
        <div className="mx-auto mt-10 flex max-w-6xl flex-wrap justify-center gap-6 px-6">
          {shown.map((project, i) => {
            const featured = i === 0 && shown.length > 2;
            return (
              <ProjectCard
                key={project.name}
                project={project}
                featured={featured}
                className={featured ? "w-full" : "w-full sm:w-[calc(50%-0.75rem)]"}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
