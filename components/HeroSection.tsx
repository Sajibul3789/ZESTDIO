"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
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

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % slides.length);

  return (
    <section className="relative pt-20 pb-12 lg:pt-5 lg:pb-14">
      <div className="page-shell">
        <div className="relative grid gap-8 lg:min-h-[calc(100vh-3.5rem)] lg:max-h-[880px] lg:grid-cols-12 lg:gap-6">
          {/* ================= LEFT COLUMN ================= */}
          <div className="relative z-20 flex flex-col justify-between lg:col-span-5 lg:py-2">
            {/* Desktop Floating Pill Navbar */}
            <div className="hidden items-center justify-between gap-4 rounded-full border border-white/12 bg-[#071417]/80 py-2 pr-5 pl-3.5 shadow-[0_12px_36px_-16px_rgba(0,0,0,0.8)] backdrop-blur-xl lg:inline-flex lg:w-fit">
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

            {/* Headline Block */}
            <div className="mt-4 lg:mt-8">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 font-tech-mono text-[10px] tracking-[0.18em] text-white/55 sm:text-[11px]">
                <span className="status-dot h-1.5 w-1.5 rounded-full bg-[#38e8ff]" />
                <span> Web Engineering Studio</span>
              </div>

              <h1 className="text-[2.3rem] font-semibold leading-[1.05] tracking-[-0.028em] text-white sm:text-5xl xl:text-[3.8rem]">
                We Engineer How
                <br />
                Companies Are
                <br />
                <span className="text-[#38e8ff]">Built Online.</span>
              </h1>
            </div>

            {/* Interactive 3-Card Strip */}
            <div className="mt-8 lg:mt-8 lg:w-[128%] xl:w-[122%]">
              <div className="rounded-[1.6rem] bg-[#040b0d] p-2.5 lg:p-3">
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                  {slides.map((slide, idx) => {
                    const Icon = slide.icon;
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`group relative flex h-28 flex-col justify-between overflow-hidden rounded-2xl border p-3.5 text-left transition-all duration-300 sm:h-32 sm:p-4 xl:h-36 ${
                          isActive
                            ? "border-[#38e8ff]/55 bg-[#091c21] shadow-[0_12px_30px_-12px_rgba(56,232,255,0.28)]"
                            : "border-white/10 bg-[#071316]/90 hover:border-white/25 hover:bg-[#0a1a1f]"
                        }`}
                      >
                        <div
                          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${slide.glow} transition-opacity duration-300 ${
                            isActive
                              ? "opacity-100"
                              : "opacity-35 group-hover:opacity-70"
                          }`}
                        />

                        <div className="relative z-10 flex items-center justify-between">
                          <span
                            className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/12 bg-black/35 xl:h-9 xl:w-9"
                            style={{ color: slide.accent }}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="font-tech-mono text-[10px] text-white/45">
                            {slide.code}
                          </span>
                        </div>

                        <div className="relative z-10">
                          <div className="text-xs font-semibold text-white sm:text-sm xl:text-[15px]">
                            {slide.title}
                          </div>
                          <div className="mt-0.5 hidden font-tech-mono text-[10px] text-white/55 sm:block">
                            {slide.subtitle}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Prev / Next Pill Arrows */}
              <div className="mt-3 flex items-center justify-between px-1 lg:w-[78%]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous discipline"
                    className="flex h-9 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/75 transition hover:border-[#38e8ff]/50 hover:bg-[#38e8ff]/10 hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next discipline"
                    className="flex h-9 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/75 transition hover:border-[#38e8ff]/50 hover:bg-[#38e8ff]/10 hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <span className="font-tech-mono text-[10px] tracking-[0.18em] text-white/45">
                  0{activeIndex + 1} / 0{slides.length}
                </span>
              </div>
            </div>

            {/* Bottom Description & Studio Metrics */}
            <div className="mt-8 lg:mt-6">
              <p className="max-w-md text-sm leading-relaxed text-[#9cb0c4] xl:text-[15px]">
                Custom websites, e-commerce platforms, and web applications
                engineered to your exact requirements. One senior team, start to
                finish.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-6">
                <Link
                  href="/contact"
                  className="link-underline text-xs font-medium text-white sm:text-sm"
                >
                  Book a 20-min call
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/portfolio"
                  className="link-underline text-xs font-medium text-white/75 hover:text-white sm:text-sm"
                >
                  See the work
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2 border-t border-white/10 pt-4 font-tech-mono text-[10px] uppercase tracking-wider text-white/50 sm:text-[11px]">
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
          <div className="relative z-10 lg:col-span-7">
            <div className="relative h-[440px] w-full overflow-hidden rounded-[2rem] border border-white/12 bg-gradient-to-b from-[#07181d]/90 via-[#041014]/95 to-[#030a0c] shadow-[0_30px_90px_-30px_rgba(0,0,0,0.95)] sm:h-[520px] lg:h-full lg:min-h-[700px]">
              <div className="tech-grid pointer-events-none absolute inset-0 opacity-70" />

              {/* Top-Right Concave Cutout + White Pill CTA (Desktop) */}
              <div className="absolute top-0 right-0 z-30 hidden rounded-bl-[1.75rem] bg-[#040b0d] pb-3 pl-3 lg:block">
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
              <div className="pointer-events-none absolute top-5 left-6 z-20 flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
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
