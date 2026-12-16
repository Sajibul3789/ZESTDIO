"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Sparkles, X } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

export interface PackageFeature {
  label: string;
  desc: string;
}

export interface PackageItem {
  code: string;
  name: string;
  priceMain: string;
  priceSuffix: string;
  target: string;
  features: PackageFeature[];
  cta: string;
  highlight: boolean;
}

export default function PackagesGrid({
  packages,
}: {
  packages: PackageItem[];
}) {
  const [selectedMobile, setSelectedMobile] = useState<PackageItem | null>(
    null,
  );

  useEffect(() => {
    if (!selectedMobile) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedMobile(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedMobile]);

  return (
    <div className="relative mt-10 sm:mt-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 inset-x-4 z-0 h-44 overflow-visible"
      >
        <div className="absolute top-2 left-[10%] h-28 w-56 rounded-full bg-white/18 blur-[48px]" />
        <div className="absolute -top-2 left-1/2 h-32 w-80 -translate-x-1/2 rounded-full bg-[#dff8ff]/24 blur-[52px]" />
        <div className="absolute top-2 right-[10%] h-28 w-56 rounded-full bg-[#38e8ff]/18 blur-[48px]" />
      </div>

      {/* ================= MOBILE (< lg): 2x2 FLOATING PANEL TRIGGERS ================= */}
      <div className="relative z-10 grid grid-cols-2 gap-3 lg:hidden">
        {packages.map((pkg, i) => {
          const isSelected = selectedMobile?.name === pkg.name;

          return (
            <AnimatedSection key={pkg.name} delay={i * 0.08}>
              <button
                type="button"
                aria-haspopup="dialog"
                aria-expanded={isSelected}
                onClick={() => setSelectedMobile(pkg)}
                className={`glass-pricing-card group relative flex h-full w-full flex-col justify-between p-3.5 text-left transition ${
                  pkg.highlight || isSelected ? "border-[#38e8ff]/40" : ""
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/[0.08] via-white/[0.02] to-transparent"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="truncate font-tech-mono text-[10px] text-white/65">
                      {pkg.code}
                    </span>
                    {pkg.highlight && (
                      <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-[#38e8ff]/35 bg-[#38e8ff]/10 px-1.5 py-0.5 font-tech-mono text-[8px] uppercase tracking-wider text-[#38e8ff]">
                        <Sparkles className="h-2.5 w-2.5" />
                        Top
                      </span>
                    )}
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-baseline gap-1">
                    <span className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                      {pkg.priceMain}
                    </span>
                    <span className="text-[11px] font-normal text-white/45">
                      / {pkg.priceSuffix}
                    </span>
                  </div>

                  <h3 className="mt-1.5 text-sm font-semibold leading-snug text-white">
                    {pkg.name}
                  </h3>
                </div>

                <div className="relative z-10 mt-3 flex items-center justify-between border-t border-white/[0.08] pt-2.5 font-tech-mono text-[10px] text-[#38e8ff]">
                  <span>{pkg.features.length} items</span>
                  <span>Details</span>
                </div>
              </button>
            </AnimatedSection>
          );
        })}
      </div>

      {/* ================= DESKTOP (lg+): BALANCED 4-CARD GRID ================= */}
      <div className="relative z-10 hidden gap-6 lg:grid lg:grid-cols-2 xl:grid-cols-4">
        {packages.map((pkg, i) => (
          <AnimatedSection key={pkg.name} delay={i * 0.08}>
            <div
              className={`glass-pricing-card flex h-full flex-col justify-between p-7 sm:p-8 ${
                pkg.highlight ? "border-white/20" : ""
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-white/[0.08] via-white/[0.02] to-transparent"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-white/75">
                    {pkg.code}
                  </span>
                  {pkg.highlight && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/20 bg-white/[0.08] px-2.5 py-0.5 font-tech-mono text-[10px] uppercase tracking-wider text-white/90">
                      <Sparkles className="h-3 w-3 text-[#38e8ff]" />
                      Popular
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-4xl font-semibold tracking-tight text-white">
                    {pkg.priceMain}
                  </span>
                  <span className="text-base font-normal text-white/40">
                    / {pkg.priceSuffix}
                  </span>
                </div>

                <div className="my-7 h-px w-full bg-white/[0.08]" />

                <p className="mb-5 text-xs font-medium text-white/80">
                  {pkg.target}
                </p>

                <ul className="space-y-4">
                  {pkg.features.map((f) => (
                    <li key={f.label} className="flex items-start gap-3.5">
                      <span className="check-circle mt-0.5">
                        <Check className="h-3 w-3 stroke-[2.4]" />
                      </span>
                      <div>
                        <div className="text-sm font-medium text-white/90">
                          {f.label}
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-white/55">
                          {f.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-10">
                <Link
                  href="/contact"
                  className={`w-full py-3.5 text-sm ${
                    pkg.highlight ? "btn-primary" : "btn-glass"
                  }`}
                >
                  {pkg.cta}
                </Link>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>

      {/* ================= MOBILE FLOATING PACKAGE PANEL ================= */}
      <AnimatePresence>
        {selectedMobile && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 lg:hidden">
            <motion.button
              type="button"
              aria-label="Close package details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMobile(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedMobile.name}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 flex max-h-[85dvh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-[#38e8ff]/25 bg-[#081318]/95 p-5 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.95)] backdrop-blur-2xl"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#38e8ff]/12 to-transparent"
              />

              <div className="relative z-10 flex shrink-0 items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="font-tech-mono text-[11px] tracking-[0.14em] text-[#38e8ff]">
                    {selectedMobile.code}
                  </span>
                  {selectedMobile.highlight && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#38e8ff]/35 bg-[#38e8ff]/10 px-2 py-0.5 font-tech-mono text-[9px] uppercase tracking-wider text-[#38e8ff]">
                      <Sparkles className="h-2.5 w-2.5" />
                      Popular
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  aria-label="Close panel"
                  onClick={() => setSelectedMobile(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/75 transition hover:border-[#38e8ff]/40 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative z-10 mt-3 shrink-0 border-b border-white/[0.08] pb-4">
                <h3 className="text-lg font-semibold text-white">
                  {selectedMobile.name}
                </h3>
                <div className="mt-1.5 flex items-baseline gap-2">
                  <span className="text-3xl font-semibold tracking-tight text-white">
                    {selectedMobile.priceMain}
                  </span>
                  <span className="text-xs text-white/45">
                    / {selectedMobile.priceSuffix}
                  </span>
                </div>
                <p className="mt-2 text-xs font-medium text-white/80">
                  {selectedMobile.target}
                </p>
              </div>

              <ul className="relative z-10 mt-4 space-y-3 overflow-y-auto pr-1">
                {selectedMobile.features.map((f) => (
                  <li key={f.label} className="flex items-start gap-3">
                    <span className="check-circle mt-0.5 shrink-0">
                      <Check className="h-3 w-3 stroke-[2.4]" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-white/90 sm:text-sm">
                        {f.label}
                      </div>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-white/60">
                        {f.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="relative z-10 mt-5 flex shrink-0 items-center gap-2.5 border-t border-white/[0.08] pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedMobile(null)}
                  className="rounded-full border border-white/12 px-4 py-2.5 text-xs font-medium text-white/75 transition hover:text-white"
                >
                  Close
                </button>
                <Link
                  href="/contact"
                  onClick={() => setSelectedMobile(null)}
                  className={`flex-1 py-2.5 text-xs ${
                    selectedMobile.highlight ? "btn-primary" : "btn-glass"
                  }`}
                >
                  <span>{selectedMobile.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
