import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const packages = [
  {
    code: "CFG_01",
    name: "Starter",
    target: "Individuals & small businesses",
    price: "From $800",
    pricingNote: "Starting price",
    pages: "Up to 5 pages",
    features: [
      "Home, About, Services, Contact",
      "Responsive mobile layout",
      "Basic contact form",
      "Template-based styling",
      "1 round of revisions",
      "30 days post-launch support",
    ],
    cms: "Optional add-on",
    timeline: "2–3 weeks",
    exclusions: "Hosting, domain registration, content writing, maintenance",
    highlight: false,
  },
  {
    code: "CFG_02",
    name: "Business",
    target: "Growing businesses",
    price: "From $2,500",
    pricingNote: "Estimated range $2,500–$6,000",
    pages: "Up to 10 pages",
    features: [
      "Custom layout & brand styling",
      "CMS / admin dashboard",
      "SEO basics & analytics setup",
      "Inquiry forms",
      "2 rounds of revisions",
      "60 days post-launch support",
    ],
    cms: "Included",
    timeline: "4–6 weeks",
    exclusions: "Hosting, domain, premium plugins, copywriting",
    highlight: true,
  },
  {
    code: "CFG_03",
    name: "E-commerce",
    target: "Online sellers",
    price: "Custom Quotation",
    pricingNote: "Based on catalogue & integrations",
    pages: "Up to 8 core pages + products",
    features: [
      "Product catalogue & categories",
      "Cart & checkout",
      "Payment gateway setup",
      "Order management panel",
      "2 rounds of revisions",
      "90 days post-launch support",
    ],
    cms: "Included",
    timeline: "6–10 weeks",
    exclusions: "Payment gateway fees, hosting, domain, product photography",
    highlight: false,
  },
  {
    code: "CFG_04",
    name: "Custom",
    target: "Organizations & specialized projects",
    price: "Custom Quotation",
    pricingNote: "Requires technical evaluation",
    pages: "Requirements-based",
    features: [
      "Custom web applications",
      "Multi-role portals & authentication",
      "Third-party API integrations",
      "Dedicated project milestones",
      "Flexible revision schedule",
      "Custom support agreement",
    ],
    cms: "As required",
    timeline: "Scoped after discovery",
    exclusions: "Depends on third-party licenses and infrastructure",
    highlight: false,
  },
];

const addons = [
  {
    name: "Additional Pages",
    price: "Fixed ($150/page)",
    billing: "One-time",
    desc: "Add more standard pages beyond the package limit.",
  },
  {
    name: "Admin Dashboard",
    price: "Custom Quotation",
    billing: "One-time",
    desc: "Manage website content through a tailored admin interface.",
  },
  {
    name: "CMS Integration",
    price: "Starting at $400",
    billing: "One-time",
    desc: "Update text and images without touching code.",
  },
  {
    name: "User Authentication",
    price: "Custom Quotation",
    billing: "One-time",
    desc: "Customer or staff registration and login with roles.",
  },
  {
    name: "Payment Gateway",
    price: "Custom Quotation",
    billing: "One-time",
    desc: "Accept online payments via cards or local providers.",
  },
  {
    name: "Blog System",
    price: "Fixed ($500)",
    billing: "One-time",
    desc: "Publish articles, news, and updates.",
  },
  {
    name: "Live Chat",
    price: "Starting at $100",
    billing: "Third-party / Recurring",
    desc: "Integrate customer communication widget.",
  },
  {
    name: "Multilingual Support",
    price: "Custom Quotation",
    billing: "One-time",
    desc: "Support two or more languages.",
  },
  {
    name: "Advanced SEO",
    price: "Range ($300–$800)",
    billing: "One-time",
    desc: "Technical SEO, structured data, and content optimization.",
  },
  {
    name: "Website Maintenance",
    price: "Starting at $100/mo",
    billing: "Recurring",
    desc: "Ongoing updates, backups, and technical support.",
  },
];

export default function PackagesPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8 md:px-12 md:pt-36">
      <AnimatedSection>
        <div className="font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[#38e8ff]/85">
          [PACKAGES] // CLEAR SCOPE
        </div>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Transparent packages. No vague promises.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
          Every package specifies what is included, what is excluded, revision
          limits, delivery estimates, and post-launch support. Extend any
          package with optional add-ons in the Project Builder.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/project-builder"
            className="inline-flex items-center gap-2 rounded-xl bg-[#38e8ff] px-5 py-3 text-sm font-medium text-[#030911] transition hover:bg-white"
          >
            Build your package & get an estimate
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm text-white transition hover:bg-white/[0.05]"
          >
            Ask a question
          </Link>
        </div>
      </AnimatedSection>

      {/* Package cards */}
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {packages.map((pkg, index) => (
          <AnimatedSection key={pkg.code} delay={index * 0.08}>
            <div
              className={`flex h-full flex-col justify-between rounded-2xl border p-6 sm:p-8 ${
                pkg.highlight
                  ? "border-[#38e8ff]/45 bg-[#38e8ff]/[0.05] shadow-[0_0_50px_rgba(56,232,255,0.08)]"
                  : "border-white/10 bg-white/[0.02]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-tech-mono text-[10px] text-white/40">
                    {pkg.code}
                  </span>
                  {pkg.highlight && (
                    <span className="rounded-full border border-[#38e8ff]/40 bg-[#38e8ff]/10 px-2.5 py-0.5 font-tech-mono text-[10px] uppercase tracking-wider text-[#38e8ff]">
                      Most Popular
                    </span>
                  )}
                </div>

                <h2 className="mt-3 text-2xl font-semibold text-white">
                  {pkg.name}
                </h2>
                <p className="mt-1 font-tech-mono text-xs text-white/50">
                  // {pkg.target}
                </p>

                <div className="mt-5 flex flex-wrap items-baseline gap-2">
                  <span className="text-3xl font-semibold text-white">
                    {pkg.price}
                  </span>
                  <span className="font-tech-mono text-xs text-white/45">
                    {pkg.pricingNote}
                  </span>
                </div>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-white/10 py-4 font-tech-mono text-xs">
                  <div>
                    <dt className="text-white/40">PAGES</dt>
                    <dd className="mt-1 text-white/85">{pkg.pages}</dd>
                  </div>
                  <div>
                    <dt className="text-white/40">DELIVERY</dt>
                    <dd className="mt-1 text-white/85">{pkg.timeline}</dd>
                  </div>
                  <div>
                    <dt className="text-white/40">CMS / ADMIN</dt>
                    <dd className="mt-1 text-white/85">{pkg.cms}</dd>
                  </div>
                  <div>
                    <dt className="text-white/40">EXCLUDED</dt>
                    <dd className="mt-1 text-white/70">{pkg.exclusions}</dd>
                  </div>
                </dl>

                <ul className="mt-5 space-y-2.5 text-sm text-white/80">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38e8ff]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  href={`/project-builder?package=${encodeURIComponent(pkg.name)}`}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 font-tech-mono text-xs font-medium transition ${
                    pkg.highlight
                      ? "bg-[#38e8ff] text-[#030911] hover:bg-white"
                      : "border border-white/15 text-white hover:bg-white/[0.05]"
                  }`}
                >
                  $ configure_package
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>

      {/* Add-ons */}
      <section className="mt-24">
        <AnimatedSection>
          <div className="font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[#38e8ff]/85">
            [ADD-ONS] // OPTIONAL MODULES
          </div>
          <h2 className="mt-3 text-3xl font-semibold text-white">
            Extend any package
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-white/70">
            One-time development costs and recurring/third-party costs are shown
            separately so you always know what repeats.
          </p>
        </AnimatedSection>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {addons.map((addon, i) => (
            <AnimatedSection key={addon.name} delay={i * 0.04}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-white/[0.02] p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-medium text-white">{addon.name}</h3>
                    <span className="rounded bg-white/[0.06] px-2 py-0.5 font-tech-mono text-[10px] text-[#38e8ff]">
                      {addon.billing}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-white/65">{addon.desc}</p>
                </div>
                <div className="mt-4 border-t border-white/10 pt-3 font-tech-mono text-xs text-white/80">
                  {addon.price}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Cost separation note */}
      <AnimatedSection delay={0.15}>
        <div className="mt-20 grid gap-6 rounded-2xl border border-white/10 bg-[#061321]/70 p-6 sm:p-8 md:grid-cols-3">
          <div>
            <h3 className="font-tech-mono text-xs uppercase text-[#38e8ff]">
              One-Time Development
            </h3>
            <p className="mt-2 text-sm text-white/70">
              Website design, development, and optional feature builds. Paid
              once per project.
            </p>
          </div>
          <div>
            <h3 className="font-tech-mono text-xs uppercase text-[#38e8ff]">
              Recurring Costs
            </h3>
            <p className="mt-2 text-sm text-white/70">
              Hosting, domain renewals, and maintenance subscriptions. Paid
              periodically.
            </p>
          </div>
          <div>
            <h3 className="font-tech-mono text-xs uppercase text-[#38e8ff]">
              Third-Party Costs
            </h3>
            <p className="mt-2 text-sm text-white/70">
              Paid plugins, external services, email/SMS subscriptions billed by
              their providers.
            </p>
          </div>
        </div>
      </AnimatedSection>
    </main>
  );
}
