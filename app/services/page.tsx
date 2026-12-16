import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ShoppingCart,
  User,
  Rocket,
  LayoutDashboard,
  GraduationCap,
  RefreshCw,
  Wrench,
  Check,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const services = [
  {
    code: "SVC_01",
    icon: Building2,
    title: "Business & Corporate Websites",
    provides:
      "Professional multi-page websites that explain your company, build credibility, and collect inquiries.",
    whoNeedsIt:
      "Small businesses, agencies, consultancies, and organizations that need a trustworthy online presence.",
    included: [
      "Custom page structure",
      "Service and company pages",
      "Contact & inquiry forms",
      "Responsive mobile design",
      "Basic SEO setup",
    ],
    expect:
      "You share your services and brand details, we structure, design, build, test, and launch the site with a clear handover.",
  },
  {
    code: "SVC_02",
    icon: ShoppingCart,
    title: "E-commerce Websites",
    provides:
      "Online stores with product catalogues, search, cart, checkout, and order notifications.",
    whoNeedsIt:
      "Online sellers, retail brands, and businesses ready to accept orders online.",
    included: [
      "Product catalogue & categories",
      "Cart and checkout flow",
      "Payment gateway integration",
      "Order management basics",
      "Mobile checkout optimization",
    ],
    expect:
      "We configure your storefront, integrate payment/shipping settings, and walk you through adding products.",
  },
  {
    code: "SVC_03",
    icon: User,
    title: "Personal Portfolio Websites",
    provides:
      "Focused personal sites for freelancers, creatives, and professionals to showcase work and attract clients.",
    whoNeedsIt:
      "Freelancers, consultants, designers, developers, and independent professionals.",
    included: [
      "Selected work gallery",
      "About & services sections",
      "Case study pages",
      "Direct inquiry form",
    ],
    expect:
      "A clean, fast portfolio that makes your experience easy to understand and easy to contact you.",
  },
  {
    code: "SVC_04",
    icon: Rocket,
    title: "Landing Pages",
    provides:
      "High-impact single-page websites built to promote a product, campaign, or service.",
    whoNeedsIt:
      "Startups, marketers, and businesses running ad campaigns or launching a new offer.",
    included: [
      "Conversion-focused hero",
      "Feature / benefit blocks",
      "Lead capture form",
      "Fast loading & analytics-ready",
    ],
    expect:
      "A focused page designed around one main action so visitors understand your offer in seconds.",
  },
  {
    code: "SVC_05",
    icon: LayoutDashboard,
    title: "Web Applications",
    provides:
      "Custom browser-based tools such as dashboards, portals, booking systems, and internal management apps.",
    whoNeedsIt:
      "Businesses with workflows that spreadsheets and off-the-shelf tools cannot handle.",
    included: [
      "Custom database design",
      "Authentication & roles",
      "Admin dashboards",
      "Workflow automation",
    ],
    expect:
      "We plan the workflow with you, build the application in milestones, and test each module before launch.",
  },
  {
    code: "SVC_06",
    icon: GraduationCap,
    title: "Educational Websites",
    provides:
      "Websites for schools, training centers, and course providers with structured course information and admissions forms.",
    whoNeedsIt:
      "Schools, colleges, coaching centers, and online course creators.",
    included: [
      "Course catalogue",
      "Admissions / inquiry forms",
      "Notices & event sections",
      "Accessible mobile layout",
    ],
    expect:
      "A clear information architecture that helps students and parents find programs and contact you quickly.",
  },
  {
    code: "SVC_07",
    icon: RefreshCw,
    title: "Website Redesign",
    provides:
      "Modernizing outdated websites with responsive layouts, faster performance, and cleaner content structure.",
    whoNeedsIt:
      "Existing website owners whose current site looks outdated, loads slowly, or fails on mobile.",
    included: [
      "Content & UX audit",
      "Modern responsive redesign",
      "Speed optimization",
      "SEO continuity (redirects)",
    ],
    expect:
      "We preserve what works, upgrade the design and performance, and migrate content safely.",
  },
  {
    code: "SVC_08",
    icon: Wrench,
    title: "Maintenance & Technical Support",
    provides:
      "Ongoing updates, security patches, backups, content changes, and troubleshooting after launch.",
    whoNeedsIt:
      "Businesses that want their website kept secure, updated, and running smoothly without managing it in-house.",
    included: [
      "Software updates",
      "Regular backups",
      "Uptime monitoring",
      "Content update support",
      "Priority bug fixes",
    ],
    expect:
      "A predictable support relationship so you can focus on your business while your site stays healthy.",
  },
];

export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8 md:px-12 md:pt-36">
      <AnimatedSection>
        <div className="font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[#38e8ff]/85">
          [SERVICES] // WHAT WE BUILD
        </div>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Web development services built around real requirements.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
          Only services we actually deliver are listed here. Every engagement
          starts with understanding what your business needs—not forcing you
          into a template.
        </p>
      </AnimatedSection>

      <div className="mt-14 space-y-8">
        {services.map((service, index) => (
          <AnimatedSection key={service.code} delay={index * 0.05}>
            <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm transition hover:border-[#38e8ff]/35 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#38e8ff]/25 bg-[#38e8ff]/10 text-[#38e8ff]">
                    <service.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-tech-mono text-[10px] text-white/40">
                      {service.code}
                    </span>
                    <h2 className="text-xl font-semibold text-white sm:text-2xl">
                      {service.title}
                    </h2>
                  </div>
                </div>
                <span className="flex items-center gap-1.5 font-tech-mono text-[10px] text-emerald-400">
                  <span className="status-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  AVAILABLE
                </span>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div>
                  <h3 className="font-tech-mono text-[10px] uppercase tracking-wider text-[#38e8ff]">
                    What it provides
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {service.provides}
                  </p>

                  <h3 className="mt-5 font-tech-mono text-[10px] uppercase tracking-wider text-[#38e8ff]">
                    Who needs it
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {service.whoNeedsIt}
                  </p>
                </div>

                <div>
                  <h3 className="font-tech-mono text-[10px] uppercase tracking-wider text-[#38e8ff]">
                    Generally included
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-white/75">
                    {service.included.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38e8ff]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="font-tech-mono text-[10px] uppercase tracking-wider text-[#38e8ff]">
                      What to expect
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">
                      {service.expect}
                    </p>
                  </div>

                  <div className="mt-6">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-white underline decoration-white/30 underline-offset-4 transition hover:text-[#38e8ff] hover:decoration-[#38e8ff]"
                    >
                      Request this service
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </AnimatedSection>
        ))}
      </div>

      <AnimatedSection delay={0.2}>
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#38e8ff]/20 bg-[#38e8ff]/[0.04] p-8 md:flex-row md:items-center">
          <div>
            <p className="font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[#38e8ff]">
              Need something custom?
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              We can scope a project outside the standard services.
            </h2>
          </div>
          <Link
            href="/project-builder"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#38e8ff] px-5 py-3 text-sm font-medium text-[#030911] transition hover:bg-white"
          >
            Open Project Builder
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </AnimatedSection>
    </main>
  );
}
