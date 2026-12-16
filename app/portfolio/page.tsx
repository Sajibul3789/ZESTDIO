"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { projects, type Project } from "@/lib/projects";

const categories: ("All" | Project["category"])[] = [
  "All",
  "Business Websites",
  "E-commerce",
  "Portfolio Websites",
  "Educational Websites",
  "Web Applications",
  "Landing Pages",
];

export default function PortfolioPage() {
  const [active, setActive] = useState<"All" | Project["category"]>("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <main className="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8 md:px-12 md:pt-36">
      <div className="font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[#38e8ff]/85">
        [PORTFOLIO] // SELECTED WORK
      </div>
      <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        Projects built to solve real business requirements.
      </h1>
      <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
        Every project shown uses approved or anonymized descriptions. Client
        names, logos, and screenshots are published only with permission.
      </p>

      {/* Category tabs */}
      <div className="mt-10 flex flex-wrap gap-2">
        {categories.map((cat) => {
          const isActive = active === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`rounded-full border px-4 py-2 font-tech-mono text-xs transition ${
                isActive
                  ? "border-[#38e8ff] bg-[#38e8ff] text-[#030911]"
                  : "border-white/15 bg-white/[0.02] text-white/70 hover:border-white/35 hover:text-white"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* 4:5 Instagram-style cards */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <Link
            key={project.slug}
            href={`/portfolio/${project.slug}`}
            className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-[#061321]"
          >
            {/* 4:5 visual area */}
            <div
              className={`relative aspect-[4/5] w-full bg-gradient-to-br ${project.thumbnailGradient} p-6 transition duration-500 group-hover:scale-[1.03]`}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1 font-tech-mono text-[10px] uppercase tracking-wider text-white/85 backdrop-blur">
                  {project.category}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white transition group-hover:border-[#38e8ff] group-hover:text-[#38e8ff]">
                  <ArrowRight className="h-4 w-4 -rotate-45 transition group-hover:rotate-0" />
                </span>
              </div>

              {/* Decorative mock browser frame */}
              <div className="mt-8 overflow-hidden rounded-xl border border-white/15 bg-[#030911]/70 p-4 backdrop-blur-md">
                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-white/25" />
                  <span className="h-2 w-2 rounded-full bg-white/25" />
                  <span className="h-2 w-2 rounded-full bg-white/25" />
                </div>
                <div className="mt-4 space-y-2">
                  <div className="h-2.5 w-2/3 rounded bg-white/20" />
                  <div className="h-2 w-1/2 rounded bg-white/10" />
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <div className="h-16 rounded-lg border border-white/10 bg-white/[0.04]" />
                    <div className="h-16 rounded-lg border border-white/10 bg-white/[0.04]" />
                  </div>
                </div>
              </div>

              <div className="absolute bottom-4 left-6 right-6 font-tech-mono text-[10px] text-white/60">
                {project.technologies.slice(0, 3).join(" · ")}
              </div>
            </div>

            {/* Bottom caption strip */}
            <div className="border-t border-white/10 bg-[#030911] p-5">
              <h2 className="text-lg font-medium text-white transition group-hover:text-[#38e8ff]">
                {project.title}
              </h2>
              <p className="mt-1 line-clamp-2 text-sm text-white/65">
                {project.shortDesc}
              </p>
              <div className="mt-4 flex items-center justify-between font-tech-mono text-[11px] text-[#38e8ff]">
                <span>Read case study</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
