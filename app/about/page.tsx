import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Users,
  Clock,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const processSteps = [
  {
    n: "01",
    title: "Requirement Collection",
    desc: "We listen to your goals in plain language—no technical jargon required.",
  },
  {
    n: "02",
    title: "Planning",
    desc: "We define page structure, features, timeline, and clear package scope.",
  },
  {
    n: "03",
    title: "Design",
    desc: "We craft the visual direction and layout for your approval.",
  },
  {
    n: "04",
    title: "Development",
    desc: "We build clean, responsive, fast code against the agreed scope.",
  },
  {
    n: "05",
    title: "Testing",
    desc: "We check mobile layouts, forms, speed, and edge cases before launch.",
  },
  {
    n: "06",
    title: "Delivery",
    desc: "We launch the website and hand over credentials with post-launch support.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 pt-32 pb-24 sm:px-8 md:px-12 md:pt-36">
      <AnimatedSection>
        <div className="font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[#38e8ff]/85">
          [COMPANY] // ABOUT ZESTDIO
        </div>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          A web development team focused on clarity, execution, and real
          results.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
          ZESTDIO builds websites and web applications tailored to customer
          requirements. We guide clients through choices without forcing
          technical terminology, and we deliver what we scope.
        </p>
      </AnimatedSection>

      {/* Strengths */}
      <section className="mt-16 grid gap-6 md:grid-cols-3">
        {[
          {
            icon: Users,
            title: "Guidance, not jargon",
            desc: "If you know your business goal but not the technical features, our “Help Me Choose” flow translates goals into the right solution.",
          },
          {
            icon: Clock,
            title: "Honest timelines & scope",
            desc: "Packages list what is included, what is excluded, revision limits, and delivery estimates upfront.",
          },
          {
            icon: ShieldCheck,
            title: "Transparent delivery",
            desc: "We publish portfolio work and testimonials only with permission, and we separate one-time vs recurring costs.",
          },
        ].map((item, i) => (
          <AnimatedSection key={item.title} delay={i * 0.08}>
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#38e8ff]/25 bg-[#38e8ff]/10 text-[#38e8ff]">
                <item.icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-lg font-medium text-white">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                {item.desc}
              </p>
            </div>
          </AnimatedSection>
        ))}
      </section>

      {/* Process */}
      <section className="mt-20">
        <AnimatedSection>
          <div className="font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[#38e8ff]/85">
            [METHOD] // HOW WE WORK
          </div>
          <h2 className="mt-3 text-3xl font-semibold text-white">
            Six clear stages from idea to launch
          </h2>
        </AnimatedSection>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, i) => (
            <AnimatedSection key={step.n} delay={i * 0.05}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <div className="flex items-center justify-between font-tech-mono text-[10px] text-white/40">
                  <span>STEP_{step.n}</span>
                  <span>{i + 1}/6</span>
                </div>
                <h3 className="mt-3 text-lg font-medium text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {step.desc}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Stats strip */}
      <AnimatedSection delay={0.15}>
        <div className="mt-20 grid gap-6 rounded-2xl border border-white/10 bg-[#061321]/70 p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
          {[
            { value: "50+", label: "Projects delivered" },
            { value: "30+", label: "Clients served" },
            { value: "2–6 wks", label: "Typical delivery" },
            { value: "24h", label: "Support response target" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-semibold text-white">
                {stat.value}
              </div>
              <div className="mt-1 font-tech-mono text-[11px] uppercase text-white/50">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection delay={0.2}>
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#38e8ff]/25 bg-[#38e8ff]/[0.04] p-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-semibold text-white">
              Want to see if we are a fit for your project?
            </h2>
            <p className="mt-2 text-sm text-white/70">
              Share your requirements and we will recommend a package or custom
              scope.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#38e8ff] px-5 py-3 font-tech-mono text-xs font-semibold text-[#030911] transition hover:bg-white"
          >
            $ start_project
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </AnimatedSection>
    </main>
  );
}
