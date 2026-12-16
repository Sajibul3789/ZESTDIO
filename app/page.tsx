import Link from "next/link";
import {
  ArrowRight,
  Check,
  Globe,
  Layers,
  ShoppingBag,
  Sparkles,
  Zap,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import AnimatedSection from "@/components/AnimatedSection";

const stack = [
  "Next.js",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Stripe",
  "Shopify",
  "Three.js",
  "Framer Motion",
  "Vercel Edge",
];

const services = [
  {
    code: "SVC_01",
    title: "Business Websites",
    desc: "Fast, conversion-focused websites engineered around your brand, positioning, and sales pipeline—never recycled templates.",
    icon: Globe,
    tags: ["Custom Design", "95+ Lighthouse", "Technical SEO"],
    span: "md:col-span-7",
  },
  {
    code: "SVC_02",
    title: "E-commerce Stores",
    desc: "High-converting storefronts with custom product catalogues, frictionless checkout, and automated order flows.",
    icon: ShoppingBag,
    tags: ["Stripe / Shopify", "Cart & Checkout", "Inventory Sync"],
    span: "md:col-span-5",
  },
  {
    code: "SVC_03",
    title: "Web Applications",
    desc: "Bespoke dashboards, client portals, SaaS MVPs, and internal tools architected for reliability and scale.",
    icon: Layers,
    tags: ["Auth & Roles", "API Integrations", "Realtime Data"],
    span: "md:col-span-5",
  },
  {
    code: "SVC_04",
    title: "Landing Pages",
    desc: "Sharp, single-focus launch pages engineered to validate products, run paid campaigns, and maximize lead conversion.",
    icon: Zap,
    tags: ["Rapid Turnaround", "Analytics Ready", "A/B Testable"],
    span: "md:col-span-7",
  },
];

const packages = [
  {
    code: "Starter Plan",
    name: "Starter",
    priceMain: "$800",
    priceSuffix: "from",
    target: "Best for individuals & small businesses",
    features: [
      {
        label: "Up to 5 custom pages",
        desc: "Clean, tailored page layouts structured around your core offer and brand voice.",
      },
      {
        label: "Fully responsive design",
        desc: "Engineered to look sharp and load cleanly across phones, tablets, and desktops.",
      },
      {
        label: "Lead capture & contact form",
        desc: "Reliable inquiry forms with instant email notifications directly to your inbox.",
      },
      {
        label: "Core performance optimization",
        desc: "Optimized images, semantic HTML, and fast initial page load speeds out of the box.",
      },
      {
        label: "30 days post-launch support",
        desc: "Bug fixes, small content tweaks, and hands-on assistance after your site goes live.",
      },
    ],
    cta: "Get Started",
    highlight: false,
  },
  {
    code: "Standard Plan",
    name: "Business",
    priceMain: "$2,500",
    priceSuffix: "from",
    target: "Best for growing companies & startups",
    features: [
      {
        label: "Up to 10 bespoke pages",
        desc: "Full multi-section site architecture built for product storytelling and lead conversion.",
      },
      {
        label: "Custom UI/UX design system",
        desc: "Reusable components, motion polish, and typography crafted specifically for your brand.",
      },
      {
        label: "Headless CMS + admin panel",
        desc: "Edit copy, publish articles, and manage case studies anytime without touching code.",
      },
      {
        label: "Technical SEO & analytics setup",
        desc: "Structured metadata, sitemaps, social cards, and conversion tracking configured at launch.",
      },
      {
        label: "60 days priority support",
        desc: "Direct senior engineer support, uptime monitoring, and fast post-launch iterations.",
      },
    ],
    cta: "Get Started",
    highlight: true,
  },
  {
    code: "Custom Plan",
    name: "E-commerce & Custom",
    priceMain: "Custom",
    priceSuffix: "quote",
    target: "Best for online brands & web apps",
    features: [
      {
        label: "Full product catalogue & variants",
        desc: "Structured inventory with filters, pricing tiers, SKUs, and dynamic product pages.",
      },
      {
        label: "Custom cart, checkout & webhooks",
        desc: "Frictionless multi-step checkout flows engineered to maximize completed orders.",
      },
      {
        label: "Stripe & local payment gateways",
        desc: "Secure payment processing, automated receipts, and regional gateway integrations.",
      },
      {
        label: "Order & customer management",
        desc: "Centralized admin dashboards for tracking orders, fulfillment, and customer accounts.",
      },
      {
        label: "Dedicated technical architecture",
        desc: "Scalable database design, role-based auth, and custom APIs built for long-term growth.",
      },
    ],
    cta: "Get Started",
    highlight: false,
  },
];

const steps = [
  {
    n: "01",
    title: "Requirements",
    duration: "Days 1–3",
    desc: "We align on business goals, target users, scope, and timeline in plain language.",
  },
  {
    n: "02",
    title: "Architecture & UI",
    duration: "Week 1",
    desc: "Wireframes, visual direction, and interactive prototypes approved before code starts.",
  },
  {
    n: "03",
    title: "Engineering",
    duration: "Weeks 2–4",
    desc: "Clean, fast, accessible production code with weekly staging previews you can test live.",
  },
  {
    n: "04",
    title: "Launch & Support",
    duration: "Go-Live",
    desc: "QA testing, zero-downtime deployment, monitoring, and dedicated post-launch care.",
  },
];

const testimonials = [
  {
    metric: "Stress-free launch",
    quote:
      "They understood what we needed without any technical jargon and delivered a site our customers genuinely love.",
    name: "Sarah M.",
    role: "Small business owner",
  },
  {
    metric: "Delivered on schedule",
    quote:
      "Clear communication, on-time delivery, and the final website performs significantly better than we expected.",
    name: "Daniel K.",
    role: "Startup founder",
  },
  {
    metric: "Full rebuild",
    quote:
      "Our old site was a mess. They rebuilt it from scratch and the entire process from kickoff to launch was effortless.",
    name: "Priya R.",
    role: "Operations manager",
  },
];

const faqs = [
  {
    q: "How long does a typical website take to build?",
    a: "Most marketing sites and business websites take 2–6 weeks depending on page count and integrations. E-commerce platforms and custom web applications are scoped with clear weekly milestones.",
  },
  {
    q: "What is included in each package?",
    a: "Every package includes design, responsive engineering, testing, and post-launch support. Full line-by-line deliverables and revision rounds are detailed on the Packages page.",
  },
  {
    q: "Do you handle hosting and domain setup?",
    a: "Yes. We can configure your domain, SSL, DNS, and production hosting (such as Vercel or AWS) under your own accounts so you retain 100% ownership.",
  },
  {
    q: "Can I add features to a package later?",
    a: "Absolutely. Everything is built modularly—so adding a blog, CMS collections, payment gateways, or custom dashboards later never requires a rewrite.",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      {/* ================= ARCHITECTURAL BENTO HERO ================= */}
      <HeroSection />

      {/* ================= TECH STACK MARQUEE ================= */}
      <section
        aria-label="Technology stack"
        className="marquee-container relative w-full border-y border-white/[0.07] bg-white/[0.015] py-5"
      >
        <div className="page-shell">
          <div className="marquee-mask w-full overflow-hidden">
            <div className="marquee-track">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  aria-hidden={copy === 1}
                  className="flex shrink-0 items-center gap-10 pr-10"
                >
                  {stack.map((tech) => (
                    <div
                      key={`${copy}-${tech}`}
                      className="flex items-center gap-10"
                    >
                      <span className="font-tech-mono text-xs uppercase tracking-[0.18em] text-white/60 transition hover:text-[#38e8ff] sm:text-[13px]">
                        {tech}
                      </span>
                      <span className="h-1 w-1 rounded-full bg-[#38e8ff]/45" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES (CLEAN BENTO) ================= */}
      <section className="py-20 sm:py-28">
        <div className="page-shell">
          <AnimatedSection>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="mb-3 font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[#38e8ff]">
                  [01] // CAPABILITIES
                </p>
                <h2 className="text-gradient max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                  Built to fit your business, not a template.
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-[#38e8ff]"
              >
                All services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </AnimatedSection>

          <div className="mt-12 grid gap-5 md:grid-cols-12">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <AnimatedSection
                  key={s.title}
                  delay={i * 0.08}
                  className={s.span}
                >
                  <div className="glass-card group flex h-full flex-col justify-between p-7 sm:p-9">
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
        </div>
      </section>

      {/* ================= PRICING (FROSTED OBSIDIAN GLASS) ================= */}
      <section className="relative border-t border-white/[0.07] py-20 sm:py-28">
        <div className="page-shell">
          <AnimatedSection>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="mb-3 font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[#38e8ff]">
                  [02] // PRICING
                </p>
                <h2 className="text-gradient max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                  Clear scope and pricing from day one.
                </h2>
              </div>
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-[#38e8ff]"
              >
                Compare all features
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </AnimatedSection>

          <div className="relative mt-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 inset-x-4 z-0 h-44 overflow-visible"
            >
              <div className="absolute top-2 left-[10%] h-28 w-56 rounded-full bg-white/18 blur-[48px]" />
              <div className="absolute -top-2 left-1/2 h-32 w-80 -translate-x-1/2 rounded-full bg-[#dff8ff]/24 blur-[52px]" />
              <div className="absolute top-2 right-[10%] h-28 w-56 rounded-full bg-[#38e8ff]/18 blur-[48px]" />
            </div>

            <div className="relative z-10 grid gap-6 lg:grid-cols-3">
              {packages.map((pkg, i) => (
                <AnimatedSection key={pkg.name} delay={i * 0.08}>
                  <div
                    className={`glass-pricing-card flex h-full flex-col justify-between p-7 sm:p-9 ${
                      pkg.highlight ? "border-white/20" : ""
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-white/[0.08] via-white/[0.02] to-transparent"
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-white/75">
                          {pkg.code}
                        </span>
                        {pkg.highlight && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/[0.08] px-2.5 py-0.5 font-tech-mono text-[10px] uppercase tracking-wider text-white/90">
                            <Sparkles className="h-3 w-3 text-[#38e8ff]" />
                            Popular
                          </span>
                        )}
                      </div>

                      <div className="mt-4 flex items-baseline gap-2">
                        <span className="text-4xl font-semibold tracking-tight text-white sm:text-[2.85rem]">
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
                          <li
                            key={f.label}
                            className="flex items-start gap-3.5"
                          >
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
          </div>
        </div>
      </section>

      {/* ================= PIPELINE ================= */}
      <section className="border-t border-white/[0.07] py-20 sm:py-28">
        <div className="page-shell">
          <AnimatedSection>
            <p className="mb-3 font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[#38e8ff]">
              [03] // PROCESS
            </p>
            <h2 className="text-gradient max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              A predictable path from kickoff to launch.
            </h2>
          </AnimatedSection>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <AnimatedSection key={step.n} delay={i * 0.08}>
                <div className="glass-card flex h-full flex-col justify-between p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/[0.045] to-transparent"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] font-tech-mono text-xs font-semibold text-[#38e8ff]">
                        {step.n}
                      </span>
                      <span className="font-tech-mono text-[10px] tracking-wider text-white/45">
                        {step.duration}
                      </span>
                    </div>

                    <h3 className="mt-6 text-lg font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9cb0c4]">
                      {step.desc}
                    </p>
                  </div>

                  <div className="relative z-10 mt-7 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.07]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#38e8ff] to-[#3d7bff]"
                      style={{ width: `${(i + 1) * 25}%` }}
                    />
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="border-t border-white/[0.07] py-20 sm:py-28">
        <div className="page-shell">
          <AnimatedSection>
            <p className="mb-3 font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[#38e8ff]">
              [04] // CLIENT LOGS
            </p>
            <h2 className="text-gradient max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              Trusted by founders and growing teams.
            </h2>
          </AnimatedSection>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <AnimatedSection key={t.name} delay={i * 0.1}>
                <figure className="glass-card flex h-full flex-col justify-between p-7 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/[0.045] to-transparent"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-wider text-[#38e8ff]">
                        {t.metric}
                      </span>
                      <span className="font-tech-mono text-[10px] text-white/35">
                        LOG_0{i + 1}
                      </span>
                    </div>

                    <blockquote className="mt-6 text-[15px] leading-relaxed text-white/85 sm:text-base">
                      “{t.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="relative z-10 mt-8 flex items-center gap-3.5 border-t border-white/[0.07] pt-5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] font-tech-mono text-xs font-semibold text-[#38e8ff]">
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">
                        {t.name}
                      </div>
                      <div className="text-xs text-[#8fa3b8]">{t.role}</div>
                    </div>
                  </figcaption>
                </figure>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="border-t border-white/[0.07] py-20 sm:py-28">
        <div className="page-shell grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <AnimatedSection>
              <div className="md:sticky md:top-28">
                <p className="mb-3 font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[#38e8ff]">
                  [05] // FAQ
                </p>
                <h2 className="text-gradient text-3xl font-semibold tracking-tight sm:text-4xl">
                  Common questions, direct answers.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-[#9cb0c4] sm:text-base">
                  Everything you need to know about how we scope, build, and
                  support your site.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <Link
                    href="/faq"
                    className="btn-secondary px-5 py-2.5 text-xs sm:text-sm"
                  >
                    Read all FAQs
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          </div>

          <div className="space-y-3 md:col-span-7">
            {faqs.map((faq, i) => (
              <AnimatedSection key={faq.q} delay={i * 0.06}>
                <details className="glass-card group rounded-2xl px-6 py-5 open:border-white/22 sm:px-7">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-white sm:text-base">
                    <span>{faq.q}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] font-tech-mono text-sm text-[#38e8ff] transition duration-200 group-open:rotate-45 group-open:border-[#38e8ff]/40">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 border-t border-white/[0.07] pt-4 text-sm leading-relaxed text-[#9cb0c4]">
                    {faq.a}
                  </p>
                </details>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-16 pb-24 sm:py-24 sm:pb-32">
        <div className="page-shell">
          <AnimatedSection>
            <div className="glass-pricing-card relative overflow-hidden p-8 sm:p-14 lg:p-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[480px] -translate-x-1/2 rounded-full bg-[#38e8ff]/16 blur-[100px]"
              />

              <div className="relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
                <div>
                  <p className="font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[#38e8ff]">
                    [06] // START_PROJECT
                  </p>
                  <h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                    Have an idea?
                    <span className="cursor-blink" />
                    <br />
                    Let’s build it properly.
                  </h2>
                  <p className="mt-4 max-w-md text-sm text-[#9cb0c4] sm:text-base">
                    Tell us what you are building. We will reply within 24 hours
                    with clear scope, timeline, and next steps.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/contact"
                    className="btn-primary px-7 py-3.5 text-sm sm:text-base"
                  >
                    Book a 20-min call
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/packages"
                    className="btn-glass px-6 py-3.5 text-sm sm:text-base"
                  >
                    View packages
                  </Link>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
