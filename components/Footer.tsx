import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#040b0d]/85 pt-16 pb-10 backdrop-blur-lg">
      <div className="page-shell">
        <div className="grid gap-10 pb-12 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9cb0c4]">
              Web engineering &amp; design studio building high-performance
              websites, e-commerce storefronts, and custom web applications.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-tech-mono text-[10px] tracking-wider text-white/65">
              <span className="status-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
              ALL SYSTEMS OPERATIONAL
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h3 className="font-tech-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
              Studio
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <Link href="/portfolio" className="transition hover:text-white">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/packages" className="transition hover:text-white">
                  Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/project-builder"
                  className="transition hover:text-white"
                >
                  Builder
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-white">
                  Company
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="md:col-span-2">
            <h3 className="font-tech-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
              Resources
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <Link href="/faq" className="transition hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Start a Project
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct CTA */}
          <div className="md:col-span-3">
            <h3 className="font-tech-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
              Let’s Talk
            </h3>
            <p className="mt-4 text-sm text-[#9cb0c4]">
              Ready to launch or rebuild your web presence?
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#38e8ff] transition hover:underline hover:underline-offset-4"
            >
              Book a discovery call
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 font-tech-mono text-[11px] text-white/40 sm:flex-row">
          <span>
            © {new Date().getFullYear()} ZESTDIO // ALL RIGHTS RESERVED
          </span>
          <span>ENGINEERED WITH PRECISION</span>
        </div>
      </div>
    </footer>
  );
}
