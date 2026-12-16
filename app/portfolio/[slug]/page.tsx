import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, ShieldCheck } from "lucide-react";
import { projects, getProjectBySlug } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <main className="mx-auto max-w-5xl px-5 pt-32 pb-24 sm:px-8 md:px-12 md:pt-36">
      <Link
        href="/portfolio"
        className="inline-flex items-center gap-2 font-tech-mono text-xs text-white/60 transition hover:text-[#38e8ff]"
      >
        <ArrowLeft className="h-4 w-4" />
        BACK_TO_PORTFOLIO
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="rounded-full border border-[#38e8ff]/35 bg-[#38e8ff]/10 px-3 py-1 font-tech-mono text-[10px] uppercase text-[#38e8ff]">
          {project.category}
        </span>
        <span className="font-tech-mono text-[11px] text-white/50">
          CLIENT: {project.clientDisplay}
        </span>
      </div>

      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        {project.title}
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/75">
        {project.shortDesc}
      </p>

      {/* Visual banner */}
      <div
        className={`mt-10 flex aspect-[16/9] items-end rounded-2xl border border-white/10 bg-gradient-to-br p-6 ${project.thumbnailGradient}`}
      >
        <div className="rounded-xl border border-white/15 bg-[#030911]/70 px-4 py-3 font-tech-mono text-xs text-white/80 backdrop-blur">
          TECH: {project.technologies.join(" · ")}
        </div>
      </div>

      {/* Case study sections */}
      <div className="mt-12 space-y-10">
        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
          <h2 className="font-tech-mono text-xs uppercase tracking-wider text-[#38e8ff]">
            01 // Project Background
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
            {project.caseStudy.background}
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <h2 className="font-tech-mono text-xs uppercase tracking-wider text-[#38e8ff]">
              02 // Customer Requirements
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {project.caseStudy.requirements.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="font-tech-mono text-[#38e8ff]">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <h2 className="font-tech-mono text-xs uppercase tracking-wider text-[#38e8ff]">
              03 // Problems Solved
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {project.caseStudy.problems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="font-tech-mono text-[#38e8ff]">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
          <h2 className="font-tech-mono text-xs uppercase tracking-wider text-[#38e8ff]">
            04 // Proposed Solution & Key Features
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
            {project.caseStudy.solution}
          </p>
          <ul className="mt-5 grid gap-2.5 text-sm text-white/75 sm:grid-cols-2">
            {project.caseStudy.features.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="font-tech-mono text-[#38e8ff]">[✓]</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
          <h2 className="font-tech-mono text-xs uppercase tracking-wider text-[#38e8ff]">
            05 // Outcomes
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            {project.caseStudy.outcomes.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="font-tech-mono text-emerald-400">[PASS]</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#061321]/70 p-4 text-xs text-white/60">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#38e8ff]" />
          <span>
            Permission notice: Client names, logos, live links, and screenshots
            are displayed only when permission is granted. Anonymized
            descriptions are used otherwise.
          </span>
        </div>
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
        <div className="font-tech-mono text-xs text-white/50">
          Need a similar project?
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-xl bg-[#38e8ff] px-5 py-3 font-tech-mono text-xs font-semibold text-[#030911] transition hover:bg-white"
        >
          $ start_project
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </main>
  );
}
