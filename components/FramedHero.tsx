"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  LayoutDashboard,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { LogoMark } from "@/components/Logo";
import Scene, { type SceneVariant } from "@/components/Scene";

type Slide = {
  id: SceneVariant;
  navLabel: string;
  stageKicker: string;
  stageTitle: string;
  pillTop: string;
  pillBottom: string;
  tags: string[];
  thumbBg: string;
  icon: typeof Code2;
};

const slides: Slide[] = [
  {
    id: "core",
    navLabel: "Architecture",
    stageKicker: "PRODUCTION ARCHITECTURE",
    stageTitle: "Custom Next.js + PostgreSQL builds",
    pillTop: "98+ Lighthouse",
    pillBottom: "Edge deployed",
    tags: ["SSR / SEO", "Custom Code", "PostgreSQL", "Zero Bloat"],
    thumbBg: "from-[#0b2c34] via-[#07161c] to-[#040a0e]",
    icon: Code2,
  },
  {
    id: "app",
    navLabel: "Web Apps",
    stageKicker: "WEB APPLICATIONS & PORTALS",
    stageTitle: "Dashboards, auth & internal tools",
    pillTop: "Role-based Auth",
    pillBottom: "Realtime sync",
    tags: ["SaaS MVP", "Admin Panel", "Prisma ORM", "API Ready"],
    thumbBg: "from-[#171f4a] via-[#0b1026] to-[#050814]",
    icon: LayoutDashboard,
  },
  {
    id: "commerce",
    navLabel: "E-Commerce",
    stageKicker: "STOREFRONTS & CHECKOUT",
    stageTitle: "High-converting product platforms",
    pillTop: "Headless CMS",
    pillBottom: "Stripe ready",
    tags: ["Catalogue", "Webhooks", "Order Sync", "Analytics"],
    thumbBg: "from-[#3b2414] via-[#1c120b] to-[#0b0806]",
    icon: ShoppingBag,
  },
];

export default function FramedHero() {
  const [index, setIndex] = useState(0);
  const active = slides[index];

  function next() {
    setIndex((i) => (i + 1) % slides.length);
  }

  function prev() {
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  }

  return (
    <section className="pt-6 pb-10 sm:pt-8 sm:pb-14">
      <div className="page-shell">
        {/* Outer dark matte frame */}
        <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#090b0d] p-4 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)] sm:rounded-[2.25rem] sm:p-6">
          {/* Subtle top sheen */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent" />

          {/* Top bar inside frame: pill nav left + white Contact CTA right */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            {/* Pill navigation */}
            <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-md">
              <Link
                href="/"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.07] text-white transition hover:bg-white/15"
                aria-label="ZESTDIO Home"
              >
                <LogoMark className="h-4 w-auto" />
              </Link>

              <Link
                href="/portfolio"
                className="rounded-full px-3 py-1.5 text-xs text-white/70 transition hover:bg-white/[0.06] hover:text-white sm:text-sm"
              >
                Work
              </Link>
              <Link
                href="/services"
                className="rounded-full px-3 py-1.5 text-xs text-white/70 transition hover:bg-white/[0.06] hover:text-white sm:text-sm"
              >
                Services
              </Link>
              <Link
                href="/packages"
                className="rounded-full px-3 py-1.5 text-xs text-white/70 transition hover:bg-white/[0.06] hover:text-white sm:text-sm"
              >
                Packages
              </Link>
              <Link
                href="/project-builder"
                className="hidden rounded-full px-3 py-1.5 text-xs text-white/70 transition hover:bg-white/[0.06] hover:text-white sm:inline-block sm:text-sm"
              >
                Builder
              </Link>
            </div>

            {/* White Contact pill CTA (matches reference top-right) */}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black shadow-lg transition hover:bg-[#dff8ff] sm:px-5 sm:py-2.5 sm:text-sm"
            >
              Contact us
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Main split grid */}
          <div className="grid items-stretch gap-6 lg:grid-cols-12">
            {/* LEFT COLUMN */}
            <div className="flex flex-col justify-between lg:col-span-5 lg:py-4 lg:pr-4">
              <div>
                {/* Headline */}
                <h1 className="text-3xl font-medium uppercase leading-[1.08] tracking-[-0.02em] text-white sm:text-4xl xl:text-[2.85rem]">
                  Modern websites.
                  <br />
                  Engineered for speed.
                  <br />
                  <span className="text-white/75">Built to scale.</span>
                </h1>

                {/* Thumbnail switcher */}
                <div className="mt-8 sm:mt-10">
                  <div className="grid max-w-md grid-cols-3 gap-2.5 sm:gap-3">
                    {slides.map((slide, i) => {
                      const Icon = slide.icon;
                      const isActive = i === index;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => setIndex(i)}
                          aria-label={slide.navLabel}
                          aria-pressed={isActive}
                          className={`group relative aspect-square overflow-hidden rounded-2xl border p-3 text-left transition-all duration-300 ${
                            isActive
                              ? "scale-[1.03] border-white/35 bg-gradient-to-br shadow-[0_12px_30px_-10px_rgba(56,232,255,0.25)] ring-1 ring-white/20"
                              : "border-white/10 bg-white/[0.02] opacity-70 hover:opacity-100"
                          } ${slide.thumbBg}`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-white/15 bg-black/30 text-white">
                              <Icon className="h-3.5 w-3.5" />
                            </span>
                            {isActive && (
                              <span className="h-1.5 w-1.5 rounded-full bg-white" />
                            )}
                          </div>

                          {/* Mini preview visual */}
                          <div className="mt-4 flex flex-col gap-1.5">
                            <div className="h-2 w-3/4 rounded-full bg-white/25" />
                            <div className="h-1.5 w-1/2 rounded-full bg-white/15" />
                            <div className="mt-2 h-8 w-full rounded-lg border border-white/10 bg-black/30" />
                          </div>

                          <span className="absolute bottom-2 left-3 font-tech-mono text-[9px] uppercase tracking-wider text-white/65">
                            {slide.navLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Arrow controls under thumbnails */}
                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous slide"
                      className="flex h-8 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/80 transition hover:border-white/35 hover:bg-white/10"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next slide"
                      className="flex h-8 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/80 transition hover:border-white/35 hover:bg-white/10"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <span className="ml-2 font-tech-mono text-[10px] uppercase tracking-wider text-white/40">
                      0{index + 1} / 0{slides.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom editorial copy */}
              <p className="mt-8 max-w-sm text-xs leading-relaxed text-white/55 sm:text-sm">
                Built with clean code, modern frameworks, and obsessive
                craftsmanship for teams that value performance and long-term
                reliability over quick templates.
              </p>
            </div>

            {/* RIGHT COLUMN: Framed visual stage */}
            <div className="lg:col-span-7">
              <div className="relative h-[380px] overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#070a0c] sm:h-[460px] lg:h-[560px]">
                {/* Ambient atmospheric glow */}
                <div
                  className="pointer-events-none absolute inset-0 transition-all duration-700"
                  style={{
                    background:
                      active.id === "commerce"
                        ? "radial-gradient(circle at 70% 35%, rgba(245,158,11,0.22), transparent 60%)"
                        : active.id === "app"
                          ? "radial-gradient(circle at 65% 40%, rgba(99,102,241,0.24), transparent 60%)"
                          : "radial-gradient(circle at 65% 40%, rgba(56,232,255,0.2), transparent 60%)",
                  }}
                />

                {/* Interactive 3D Scene filling the stage */}
                <div className="absolute inset-0">
                  <Scene variant={active.id} className="h-full w-full" />
                </div>

                {/* Top-left stage label */}
                <div className="pointer-events-none absolute left-5 top-5 z-10 max-w-[240px]">
                  <div className="font-tech-mono text-[10px] uppercase tracking-[0.18em] text-white/60">
                    {active.stageKicker}
                  </div>
                  <div className="mt-1 text-sm font-medium text-white sm:text-base">
                    {active.stageTitle}
                  </div>
                </div>

                {/* Floating white annotation pill 1 (top-right with pointer notch) */}
                <div className="pointer-events-none absolute right-5 top-24 z-20 sm:right-10 sm:top-32">
                  <div className="relative rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-black shadow-2xl">
                    {active.pillTop}
                    <span className="absolute -bottom-1 left-4 h-2.5 w-2.5 rotate-45 bg-white" />
                  </div>
                </div>

                {/* Floating white annotation pill 2 (bottom-right with pointer notch) */}
                <div className="pointer-events-none absolute bottom-20 right-6 z-20 sm:bottom-24 sm:right-16">
                  <div className="relative rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-black shadow-2xl">
                    {active.pillBottom}
                    <span className="absolute -bottom-1 left-4 h-2.5 w-2.5 rotate-45 bg-white" />
                  </div>
                </div>

                {/* Bottom-right tech tag pills */}
                <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-end gap-1.5 sm:left-6 sm:right-6 sm:bottom-5">
                  {active.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-black/55 px-3 py-1 font-tech-mono text-[10px] text-white/80 backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
