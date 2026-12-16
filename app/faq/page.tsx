"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const faqGroups = [
  {
    category: "Packages & Pricing",
    items: [
      {
        q: "How do I know which package is right for my business?",
        a: "Start with the Packages page to compare included pages and features. If you are still unsure, use the Project Builder's “Not Sure / Help Me Choose” option and answer a few simple questions in plain language.",
      },
      {
        q: "Are package prices final?",
        a: "Fixed-scope items have predictable pricing, but most packages are starting prices or estimated ranges. Complex requirements receive a custom quotation after we review your needs.",
      },
      {
        q: "What is the difference between one-time, recurring, and third-party costs?",
        a: "One-time costs cover design and development paid once. Recurring costs include hosting, domain renewals, and maintenance subscriptions. Third-party costs come from external providers like paid plugins, SMS/email services, or payment gateways.",
      },
      {
        q: "Can I upgrade a package later or add features after launch?",
        a: "Yes. Optional add-ons such as a blog system, CMS enhancements, payment gateway, or multilingual support can be added at any stage.",
      },
    ],
  },
  {
    category: "Delivery & Process",
    items: [
      {
        q: "How long does a typical website take to build?",
        a: "Starter sites typically take 2–3 weeks, Business sites 4–6 weeks, and E-commerce or custom web applications 6–10+ weeks depending on scope and feedback speed.",
      },
      {
        q: "What do you need from me to get started?",
        a: "We need your business details, goals, preferred structure, any logo/brand assets you have, sample websites you like, and content or text if available. If you do not have content ready, we will guide you on what is required.",
      },
      {
        q: "How many revisions are included?",
        a: "Revision limits are stated on each package: Starter includes 1 round, Business and E-commerce include 2 rounds, and Custom projects define revision milestones in the proposal.",
      },
      {
        q: "Do you provide content writing and photography?",
        a: "Content writing, product photography, and premium stock assets are generally excluded unless specifically added to your scope.",
      },
    ],
  },
  {
    category: "Hosting, Domain & Maintenance",
    items: [
      {
        q: "Are hosting and domain registration included in the package?",
        a: "Hosting and domain registration are excluded from core package prices by default and can be configured as optional add-ons so you own your accounts and pay providers directly.",
      },
      {
        q: "What happens after launch?",
        a: "Every package includes a post-launch support window (30 to 90 days depending on package) for bug fixes and launch stabilization. Ongoing updates and backups can be added as a monthly maintenance plan.",
      },
      {
        q: "Can you redesign and maintain an existing website?",
        a: "Yes. We offer website redesign and ongoing technical support. We audit your current site, preserve SEO continuity with redirects, and modernize the layout and speed.",
      },
    ],
  },
  {
    category: "Custom Projects & Portfolios",
    items: [
      {
        q: "What if my project does not fit any predefined package?",
        a: "Choose “Request a Custom Website” in the Project Builder or use the Contact page. We review your requirements and prepare a custom proposal and quotation.",
      },
      {
        q: "Will my project be shown in your portfolio?",
        a: "Only with your permission. We never publish client names, logos, screenshots, or confidential details without approval. If permission is unavailable, we use an anonymized description.",
      },
      {
        q: "Do you sign NDAs or work on confidential internal tools?",
        a: "Yes. For internal applications or confidential projects, we can work privately and omit the project from public portfolio listings.",
      },
    ],
  },
];

export default function FaqPage() {
  const [query, setQuery] = useState("");

  const filteredGroups = faqGroups
    .map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          item.q.toLowerCase().includes(query.toLowerCase()) ||
          item.a.toLowerCase().includes(query.toLowerCase()),
      ),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <main className="mx-auto max-w-4xl px-5 pt-32 pb-24 sm:px-8 md:px-12 md:pt-36">
      <div className="font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[#38e8ff]/85">
        [FAQ] // COMPLETE KNOWLEDGE BASE
      </div>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        Frequently asked questions
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
        Complete answers about packages, pricing, timelines, hosting,
        maintenance, and custom projects.
      </p>

      <div className="mt-8">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions..."
          className="w-full rounded-xl border border-white/10 bg-[#061321] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#38e8ff] focus:outline-none"
        />
      </div>

      <div className="mt-10 space-y-12">
        {filteredGroups.map((group) => (
          <section key={group.category}>
            <h2 className="font-tech-mono text-xs uppercase tracking-wider text-[#38e8ff]">
              // {group.category}
            </h2>
            <div className="mt-4 space-y-3">
              {group.items.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 open:border-[#38e8ff]/35 sm:px-6"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-white">
                    <span>
                      <span className="mr-2 font-tech-mono text-[#38e8ff]">
                        ?
                      </span>
                      {item.q}
                    </span>
                    <span className="shrink-0 font-tech-mono text-white/40 transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        ))}

        {filteredGroups.length === 0 && (
          <p className="text-sm text-white/50">
            No matching questions found. Try another search or{" "}
            <Link href="/contact" className="text-[#38e8ff] underline">
              contact us
            </Link>
            .
          </p>
        )}
      </div>

      <div className="mt-16 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#38e8ff]/25 bg-[#38e8ff]/[0.04] p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Still have a question?
          </h2>
          <p className="mt-1 text-sm text-white/70">
            Send us your requirements and we will reply directly.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#38e8ff] px-5 py-3 font-tech-mono text-xs font-semibold text-[#030911] transition hover:bg-white"
        >
          $ contact_us
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </main>
  );
}
