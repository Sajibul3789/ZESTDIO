"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Layers,
  ShoppingBag,
} from "lucide-react";
import Logo from "@/components/Logo";
import Scene, { type SceneVariant } from "@/components/Scene";

const navLinks = [
  { href: "/portfolio", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/packages", label: "Packages" },
  { href: "/project-builder", label: "Builder" },
  { href: "/about", label: "Company" },
];

const slides: {
  id: string;
  variant: SceneVariant;
  code: string;
  title: string;
  subtitle: string;
  accent: string;
  glow: string;
  icon: typeof Globe;
  callouts: [string, string];
  pills: string[];
}[] = [
  {
    id: "websites",
    variant: "core",
    code: "01",
    title: "Business Sites",
    subtitle: "Brand & Conversion",
    accent: "#38e8ff",
    glow: "from-[#38e8ff]/25 via-[#0e4452]/30 to-transparent",
    icon: Globe,
    callouts: ["99.98% Uptime SLA", "95+ Lighthouse Score"],
    pills: [
      "Next.js",
      "Custom UI",
      "Technical SEO",
      "Edge Fast",
      "Senior Team",
    ],
  },
  {
    id: "apps",
    variant: "app",
    code: "02",
    title: "Web Apps",
    subtitle: "Dashboards & SaaS",
    accent: "#818cf8",
    glow: "from-[#818cf8]/25 via-[#252b69]/30 to-transparent",
    icon: Layers,
    callouts: ["Realtime Architecture", "Role-Based Auth"],
    pills: [
      "TypeScript",
      "PostgreSQL",
      "API Design",
      "Scalable",
      "Full Ownership",
    ],
  },
  {
    id: "commerce",
    variant: "commerce",
    code: "03",
    title: "E-Commerce",
    subtitle: "Storefronts & Scale",
    accent: "#fbbf24",
    glow: "from-[#fbbf24]/25 via-[#5c3a14]/30 to-transparent",
    icon: ShoppingBag,
    callouts: ["Frictionless Checkout", "Automated Orders"],
    pills: [
      "Stripe",
      "Shopify",
      "Custom Cart",
      "Inventory Sync",
      "High Conversion",
    ],
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = slides[activeIndex];

  return (
    <section className="relative pt-20 pb-10 lg:flex lg:h-[100dvh] lg:max-h-[100dvh] lg:items-stretch lg:overflow-hidden lg:py-4 xl:py-5">
      <div className="page-shell lg:h-full">
        <div className="relative grid gap-6 lg:h-full lg:grid-cols-12 lg:gap-6">
          {/* ================= LEFT COLUMN ================= */}
          <div className="relative z-20 flex flex-col justify-between gap-6 lg:col-span-5 lg:h-full lg:min-h-0 lg:gap-0 lg:py-1">
            {/* 1. Desktop Floating Pill Navbar (anchored top) */}
            <div className="hidden shrink-0 items-center justify-between gap-4 rounded-full border border-white/12 bg-[#071417]/80 py-2 pr-5 pl-3.5 shadow-[0_12px_36px_-16px_rgba(0,0,0,0.8)] backdrop-blur-xl lg:inline-flex lg:w-fit">
              <div className="origin-left scale-90">
                <Logo />
              </div>
              <div className="h-4 w-px bg-white/12" />
              <nav className="flex items-center gap-5 xl:gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-xs font-medium text-white/65 transition hover:text-white xl:text-[13px]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* 2. Headline + 3-Card Strip (grouped tightly so vertical spacing stays balanced) */}
            <div className="flex shrink-0 flex-col gap-6 lg:gap-7 xl:gap-9">
              {/* Headline Block */}
              <div>
                <div className="mb-3 inline-flex flex-wrap items-center gap-2 font-tech-mono text-[10px] tracking-[0.18em] text-white/55 sm:text-[11px] xl:mb-4">
                  <span className="status-dot h-2.5 w-2.5 rounded-full bg-[#38e8ff]" />
                  <span>Web Engineering Studio</span>
                </div>

                <h1 className="text-[2.25rem] font-semibold leading-[1.06] tracking-wider text-white sm:text-5xl lg:text-[clamp(2.1rem,5vh,3.6rem)]">
                  We Engineer How
                  <br />
                  Companies Are
                  <br />
                  <span className="text-[#38e8ff]">Built Online.</span>
                </h1>
              </div>

              {/* Interactive 3-Card Strip */}
              <div className="lg:w-[128%] xl:w-[122%]">
                <div className="w-full rounded-r-[2.75rem] bg-[var(--bg-deep)] py-2 pr-2.5 pl-0 lg:py-2.5 lg:pr-3 lg:pl-0">
                  <div className="grid grid-cols-3 gap-3 sm:gap-3.5">
                    {slides.map((slide, idx) => {
                      const Icon = slide.icon;
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className={`group relative flex h-40 flex-col justify-between overflow-hidden rounded-[2.25rem] border p-4 text-left transition-all duration-300 sm:h-44 sm:p-5 lg:h-[clamp(175px,24vh,250px)] xl:p-6 ${
                            isActive
                              ? "border-[#38e8ff]/60 bg-[#0e232b] shadow-[0_12px_32px_-12px_rgba(56,232,255,0.32)]"
                              : "border-white/10 bg-[#0c1b21]/90 hover:border-[#38e8ff]/30 hover:bg-[#10242c]"
                          }`}
                        >
                          <div
                            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${slide.glow} transition-opacity duration-300 ${
                              isActive
                                ? "opacity-100"
                                : "opacity-35 group-hover:opacity-75"
                            }`}
                          />

                          <div className="relative z-10 flex items-center justify-between">
                            <span
                              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/14 bg-[#071216]/75 sm:h-11 sm:w-11 xl:h-12 xl:w-12"
                              style={{ color: slide.accent }}
                            >
                              <Icon className="h-5 w-5 xl:h-6 xl:w-6" />
                            </span>
                            <span className="font-tech-mono text-xs text-white/50">
                              [{slide.code}]
                            </span>
                          </div>

                          <div className="relative z-10">
                            <div className="text-sm font-semibold leading-snug text-white sm:text-base xl:text-lg">
                              {slide.title}
                            </div>
                            <div className="mt-1 hidden font-tech-mono text-[11px] text-white/60 sm:block xl:text-xs">
                              {slide.subtitle}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Bottom Description & Studio Metrics (anchored bottom) */}
            <div className="shrink-0">
              <p className="max-w-md text-sm leading-relaxed text-[#9cb0c4] xl:text-[15px]">
                Custom websites, e-commerce platforms, and web applications
                engineered to your exact requirements. One senior team, start to
                finish.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3.5">
                {/* Primary: Solid Cyan Gradient Fill */}
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#38e8ff] to-[#22c8e5] px-5 py-2.5 text-xs font-semibold text-[#040d11] shadow-[0_8px_28px_-6px_rgba(56,232,255,0.55)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_12px_32px_-4px_rgba(56,232,255,0.7)] sm:text-sm"
                >
                  <span>Book a 20-min call</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>

                {/* Secondary: Deep Teal-Slate Fill */}
                <Link
                  href="/portfolio"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#38e8ff]/25 bg-[#10252e] px-5 py-2.5 text-xs font-medium text-white transition duration-200 hover:-translate-y-0.5 hover:border-[#38e8ff]/55 hover:bg-[#15323e] sm:text-sm"
                >
                  <span>See the work</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#38e8ff] transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-7 gap-y-2 border-t border-white/10 pt-3.5 font-tech-mono text-[10px] uppercase tracking-wider text-white/50 sm:text-[11px]">
                <span>
                  <span className="text-[#38e8ff]">UPTIME</span> 99.98%
                </span>
                <span>
                  <span className="text-[#38e8ff]">DEPLOYS</span> 50+
                </span>
                <span>
                  <span className="text-[#38e8ff]">DELIVERY</span> 2–6 WKS
                </span>
              </div>
            </div>
          </div>

          {/* ================= RIGHT 3D SHOWCASE PANEL ================= */}
          <div className="relative z-10 lg:col-span-7 lg:h-full lg:min-h-0">
            <div className="relative h-[440px] w-full overflow-hidden rounded-[2.75rem] border border-white/12 bg-gradient-to-b from-[#07181d]/90 via-[#041014]/95 to-[#030a0c] shadow-[0_30px_90px_-30px_rgba(0,0,0,0.95)] sm:h-[520px] lg:h-full">
              <div className="tech-grid pointer-events-none absolute inset-0 opacity-70" />

              {/* Top-Right Concave Cutout + White Pill CTA */}
              <div className="absolute top-0 right-0 z-40 hidden rounded-bl-[2.25rem] bg-[var(--bg-deep)] pt-4 pr-4 pb-3 pl-3 lg:block">
                <span
                  aria-hidden="true"
                  className="scoop-tl pointer-events-none absolute top-0 -left-6 h-6 w-6"
                />
                <span
                  aria-hidden="true"
                  className="scoop-tl pointer-events-none absolute -bottom-6 right-0 h-6 w-6"
                />

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-5 text-sm font-semibold text-[#040b0d] shadow-[0_10px_30px_-10px_rgba(255,255,255,0.4)] transition hover:bg-[#dff8ff]"
                >
                  <span>Contact us</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#040b0d] text-white transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#082229]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>

              {/* Top-left panel mode badge */}
              <div className="pointer-events-none absolute top-6 left-7 z-20 flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: active.accent }}
                />
                <span>MODE // {active.title}</span>
              </div>

              {/* Live 3D Interactive Scene */}
              <div className="h-full w-full">
                <Scene variant={active.variant} className="h-full w-full" />
              </div>

              {/* Floating Editorial Callout Badges */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="pointer-events-none absolute inset-0 z-20"
                >
                  <div className="absolute top-[27%] right-5 flex items-center gap-2 rounded-full border border-white/20 bg-white/95 px-3.5 py-2 text-xs font-medium text-[#040b0d] shadow-[0_12px_30px_-8px_rgba(0,0,0,0.7)] sm:right-9 sm:px-4">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: active.accent }}
                    />
                    {active.callouts[0]}
                  </div>

                  <div className="absolute right-6 bottom-[23%] flex items-center gap-2 rounded-full border border-white/20 bg-white/95 px-3.5 py-2 text-xs font-medium text-[#040b0d] shadow-[0_12px_30px_-8px_rgba(0,0,0,0.7)] sm:right-12 sm:px-4">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: active.accent }}
                    />
                    {active.callouts[1]}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Bottom-Right Frosted Capability Pills */}
              <div className="absolute right-5 bottom-5 left-5 z-20 flex flex-wrap justify-end gap-2 sm:right-7 sm:bottom-6 sm:left-auto sm:max-w-[360px]">
                {active.pills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-white/15 bg-[#040b0d]/65 px-3 py-1.5 font-tech-mono text-[10px] tracking-wide text-white/80 backdrop-blur-md"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
