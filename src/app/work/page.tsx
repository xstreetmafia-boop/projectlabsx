import type { Metadata } from "next";
import Link from "next/link";
import PixelHero from "@/components/PixelHero";
import WorkGallery, { ProjectCard } from "@/components/WorkGallery";
import { UNDER_CONSTRUCTION } from "@/lib/projects";
import { STATS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work from Project Labs X — including ProjectLabsX, PropXLabs, Kyvorant, DEMO E-Commerce, Heka Labs, Catalystree, AX Ventures, and Talk of Town.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work — Project Labs X",
    description: "Selected work from Project Labs X — live sites and product builds.",
    url: "/work",
  },
};

const steps = [
  { title: "Discover", detail: "We learn the problem, the users, and the real constraints." },
  { title: "Design", detail: "Wireframes and prototypes are tested before production code." },
  { title: "Build", detail: "Short iterations, with feedback and testing from day one." },
  { title: "Launch", detail: "We ship, measure what happened, and keep improving." },
];

export default function WorkPage() {
  return (
    <div className="pt-28 pb-24">
      <header className="mx-auto max-w-6xl px-6 text-center">
        <PixelHero word="WORK" maxWidth={380} heading />
        <p className="mx-auto mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Brands, websites, apps and AI, <span className="text-accent-soft">built end to end.</span>
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-muted text-pretty">
          Project Labs X is a design, development and AI research studio in Kozhikode, Kerala.
          We take an idea from the first sketch to launch: how it looks, how it works and the
          code behind it. Here are some of the things we&apos;ve made, from client websites to
          trading tools and our own AI projects.
        </p>
        <dl className="mt-6 flex flex-wrap justify-center gap-x-12 gap-y-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="text-sm text-muted">{stat.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight text-accent">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section aria-label="Projects" className="mt-10">
        <WorkGallery />
      </section>

      <div className="mx-auto max-w-6xl px-6">
        <section className="mt-24">
          <h2 className="text-3xl font-semibold tracking-tight">Under construction</h2>
          <p className="mt-4 max-w-2xl rounded-2xl border border-accent/50 bg-accent/10 p-5 text-sm">
            This project is still being built. © Project Labs X, all rights reserved. Copying,
            duplicating or reusing any part of it without our written permission may lead to
            legal action by the company.
          </p>
          <div className="mt-8 flex flex-wrap gap-6">
            {UNDER_CONSTRUCTION.map((project) => (
              <ProjectCard
                key={project.name}
                project={project}
                featured={false}
                className="w-full sm:w-[calc(50%-0.75rem)]"
              />
            ))}
          </div>
        </section>

        <section className="mt-24">
          <h2 className="text-3xl font-semibold tracking-tight">Project walkthrough</h2>
          <video
            src="/workvideo1.mp4"
            className="mt-8 aspect-video w-full rounded-2xl border border-border bg-black object-contain"
            controls
            muted
            loop
            playsInline
            preload="metadata"
          />
        </section>

        <section className="mt-24">
          <h2 className="text-3xl font-semibold tracking-tight">How we do it.</h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="border-t border-accent pt-4">
                <p className="font-mono text-xs text-accent-soft">0{i + 1}</p>
                <h3 className="mt-2 font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-24 text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Have a project in mind?</h2>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Start a project
          </Link>
        </section>
      </div>
    </div>
  );
}
