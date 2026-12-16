"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Globe,
  Layers,
  ShoppingBag,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

export interface ServiceItem {
  code: string;
  title: string;
  desc: string;
  iconName: "globe" | "shopping-bag" | "layers" | "zap";
  tags: string[];
  span: string;
}

const iconMap: Record<ServiceItem["iconName"], LucideIcon> = {
  globe: Globe,
  "shopping-bag": ShoppingBag,
  layers: Layers,
  zap: Zap,
};

export default function ServicesGrid({
  services,
}: {
  services: ServiceItem[];
}) {
  const [selectedMobile, setSelectedMobile] = useState<ServiceItem | null>(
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

  const SelectedIcon = selectedMobile ? iconMap[selectedMobile.iconName] : null;

  return (
    <>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 md:grid-cols-12">
        {services.map((s, i) => {
          const Icon = iconMap[s.iconName];
          const isSelected = selectedMobile?.code === s.code;

          return (
            <AnimatedSection key={s.title} delay={i * 0.08} className={s.span}>
              {/* ================= MOBILE (< md): 2-PER-ROW FLOATING PANEL TRIGGER ================= */}
              <button
                type="button"
                aria-haspopup="dialog"
                aria-expanded={isSelected}
                onClick={() => setSelectedMobile(s)}
                className={`glass-card group relative flex h-full w-full flex-col justify-between p-3.5 text-left transition md:hidden ${
                  isSelected ? "border-[#38e8ff]/45" : ""
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/[0.045] to-transparent"
                />

                <div className="relative z-10 flex w-full items-center justify-between gap-1.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-[#38e8ff]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-tech-mono text-[9px] tracking-[0.12em] text-white/40">
                    {s.code}
                  </span>
                </div>

                <h3 className="relative z-10 mt-3 text-sm font-semibold leading-snug tracking-tight text-white">
                  {s.title}
                </h3>
              </button>

              {/* ================= DESKTOP (md+): UNCHANGED FULL BENTO CARD ================= */}
              <div className="glass-card group hidden h-full flex-col justify-between p-7 sm:p-9 md:flex">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/[0.045] to-transparent"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#38e8ff] transition duration-300 group-hover:border-[#38e8ff]/35 group-hover:bg-[#38e8ff]/10">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-tech-mono text-[10px] tracking-[0.16em] text-white/35">
                      {s.code}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#9cb0c4] sm:text-[15px]">
                    {s.desc}
                  </p>
                </div>

                <div className="relative z-10 mt-8 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                  {s.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1 font-tech-mono text-[11px] text-white/65"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          );
        })}
      </div>

      {/* ================= MOBILE FLOATING DETAIL PANEL ================= */}
      <AnimatePresence>
        {selectedMobile && SelectedIcon && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:hidden">
            <motion.button
              type="button"
              aria-label="Close service details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMobile(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedMobile.title}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-[#38e8ff]/25 bg-[#081318]/95 p-5 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.95)] backdrop-blur-2xl"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#38e8ff]/10 to-transparent"
              />

              <div className="relative z-10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#38e8ff]/25 bg-[#38e8ff]/10 text-[#38e8ff]">
                    <SelectedIcon className="h-5 w-5" />
                  </div>
                  <span className="font-tech-mono text-[11px] tracking-[0.16em] text-[#38e8ff]">
                    {selectedMobile.code}
                  </span>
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

              <h3 className="relative z-10 mt-4 text-xl font-semibold tracking-tight text-white">
                {selectedMobile.title}
              </h3>

              <p className="relative z-10 mt-2 text-sm leading-relaxed text-[#9cb0c4]">
                {selectedMobile.desc}
              </p>

              <div className="relative z-10 mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-4">
                {selectedMobile.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#38e8ff]/15 bg-[#38e8ff]/[0.06] px-2.5 py-1 font-tech-mono text-[10px] text-white/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="relative z-10 mt-5 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedMobile(null)}
                  className="rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-white/75 transition hover:text-white"
                >
                  Close
                </button>
                <Link
                  href="/services"
                  onClick={() => setSelectedMobile(null)}
                  className="btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs"
                >
                  Explore service
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
