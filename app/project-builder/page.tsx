"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, HelpCircle, Layers, Sparkles } from "lucide-react";

const packageOptions = [
  {
    id: "starter",
    name: "Starter",
    priceNote: "From $800",
    desc: "Basic informational website for individuals & small businesses.",
    included:
      "Up to 5 pages, responsive layout, contact form, 30 days support.",
    limits: "Template styling, 1 revision round.",
  },
  {
    id: "business",
    name: "Business",
    priceNote: "From $2,500",
    desc: "More pages, custom design, CMS/admin panel, SEO basics.",
    included: "Up to 10 pages, CMS, 2 revision rounds, 60 days support.",
    limits: "Excludes hosting, domain, copywriting.",
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    priceNote: "Custom Quotation",
    desc: "Product catalogue, cart, checkout, and order management.",
    included:
      "Storefront, payment gateway setup, admin panel, 90 days support.",
    limits: "Final price confirmed after catalogue review.",
  },
  {
    id: "custom",
    name: "Custom Website",
    priceNote: "Custom Quotation",
    desc: "For specialized requirements, portals, or web applications.",
    included: "Requirements-based architecture, features, and timeline.",
    limits: "No predefined package limits.",
  },
];

const addonOptions = [
  {
    id: "extra-pages",
    name: "Additional Pages",
    price: "Fixed: $150/page",
    type: "One-time",
    custom: false,
  },
  {
    id: "admin-dash",
    name: "Admin Dashboard",
    price: "Custom Quotation Required",
    type: "One-time",
    custom: true,
  },
  {
    id: "cms",
    name: "CMS Integration",
    price: "Starting at $400",
    type: "One-time",
    custom: false,
  },
  {
    id: "auth",
    name: "User Authentication",
    price: "Custom Quotation Required",
    type: "One-time",
    custom: true,
  },
  {
    id: "payment",
    name: "Payment Gateway",
    price: "Custom Quotation Required",
    type: "One-time",
    custom: true,
  },
  {
    id: "blog",
    name: "Blog System",
    price: "Fixed: $500",
    type: "One-time",
    custom: false,
  },
  {
    id: "chat",
    name: "Live Chat",
    price: "Starting at $100",
    type: "Third-party",
    custom: false,
  },
  {
    id: "multilingual",
    name: "Multilingual Support",
    price: "Custom Quotation Required",
    type: "One-time",
    custom: true,
  },
  {
    id: "seo",
    name: "Advanced SEO",
    price: "Range: $300–$800",
    type: "One-time",
    custom: false,
  },
  {
    id: "maintenance",
    name: "Website Maintenance",
    price: "Starting at $100/mo",
    type: "Recurring",
    custom: false,
  },
];

const timelines = [
  "As soon as practical",
  "Within 1–2 months",
  "Within 3–6 months",
  "Flexible timeline",
  "Not decided yet",
];

const budgets = [
  "Not decided yet",
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $6,000",
  "$6,000+",
];

export default function ProjectBuilderPage() {
  const [startingPoint, setStartingPoint] = useState<
    "package" | "custom" | "help"
  >("package");
  const [selectedPackage, setSelectedPackage] = useState("business");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [guidance, setGuidance] = useState({
    businessType: "",
    goal: "",
    sellsOnline: "",
    customerAccounts: "",
    selfUpdate: "",
    examples: "",
  });
  const [details, setDetails] = useState({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    description: "",
    timeline: "Within 1–2 months",
    budget: "Not decided yet",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [reference, setReference] = useState("");

  const currentPkg = packageOptions.find((p) => p.id === selectedPackage);

  function toggleAddon(id: string) {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  function buildSummary() {
    const chosenAddons = addonOptions.filter((a) =>
      selectedAddons.includes(a.id),
    );
    const lines: string[] = [];
    lines.push(`[STARTING POINT]: ${startingPoint.toUpperCase()}`);
    if (startingPoint === "package" && currentPkg) {
      lines.push(`[PACKAGE]: ${currentPkg.name} (${currentPkg.priceNote})`);
      lines.push(`[PACKAGE INCLUDES]: ${currentPkg.included}`);
    } else if (startingPoint === "custom") {
      lines.push(
        `[PACKAGE]: Custom Website Request (Custom Quotation Required)`,
      );
    } else {
      lines.push(`[PACKAGE]: Not Sure / Help Me Choose`);
      lines.push(
        `[GUIDANCE ANSWERS]: Business type: ${guidance.businessType || "N/A"}; Goal: ${guidance.goal || "N/A"}; Sell online: ${guidance.sellsOnline || "N/A"}; Customer accounts: ${guidance.customerAccounts || "N/A"}; Self-update content: ${guidance.selfUpdate || "N/A"}; Examples: ${guidance.examples || "N/A"}`,
      );
    }

    if (chosenAddons.length > 0) {
      lines.push(
        `[SELECTED ADD-ONS]: ${chosenAddons
          .map((a) => `${a.name} (${a.price} | ${a.type})`)
          .join("; ")}`,
      );
    } else {
      lines.push(`[SELECTED ADD-ONS]: None`);
    }

    lines.push(`[TIMELINE]: ${details.timeline}`);
    lines.push(`[BUDGET]: ${details.budget}`);
    lines.push(`[BUSINESS NAME]: ${details.businessName || "N/A"}`);
    lines.push(`[PHONE/WHATSAPP]: ${details.phone || "N/A"}`);
    lines.push(`[PROJECT DETAILS]:\n${details.description}`);
    return lines.join("\n");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!details.name || !details.email || !details.description) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    const projectType =
      startingPoint === "package" && currentPkg
        ? `Package Configurator — ${currentPkg.name}`
        : startingPoint === "custom"
          ? "Custom Website Request"
          : "Help Me Choose Guidance";

    const res = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: details.name,
        email: details.email,
        projectType,
        message: buildSummary(),
      }),
    });

    if (res.ok) {
      const data = await res.json();
      setReference(
        data.id
          ? `REF-${String(data.id).slice(-6).toUpperCase()}`
          : "SUBMITTED",
      );
      setStatus("sent");
    } else {
      setStatus("error");
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-5 pt-32 pb-24 sm:px-8 md:px-12 md:pt-36">
      <div className="font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[#38e8ff]/85">
        [PROJECT_BUILDER] // QUOTATION ASSISTANT
      </div>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        Configure your project
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
        The displayed amounts are initial estimates based on your selections.
        The final price and delivery timeline will be confirmed after our team
        reviews your requirements.
      </p>

      <form onSubmit={handleSubmit} className="mt-10 space-y-10">
        {/* 1. Starting point */}
        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
          <h2 className="font-tech-mono text-xs uppercase tracking-wider text-[#38e8ff]">
            Step 01 // Choose a starting point
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {[
              {
                id: "package",
                icon: Layers,
                title: "Select a package",
                desc: "Choose a predefined configuration.",
              },
              {
                id: "custom",
                icon: Sparkles,
                title: "Request a custom website",
                desc: "For requirements outside standard packages.",
              },
              {
                id: "help",
                icon: HelpCircle,
                title: "Not Sure / Help Me Choose",
                desc: "Answer simple questions and we recommend a solution.",
              },
            ].map((item) => {
              const active = startingPoint === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setStartingPoint(item.id as "package" | "custom" | "help")
                  }
                  className={`rounded-xl border p-5 text-left transition ${
                    active
                      ? "border-[#38e8ff] bg-[#38e8ff]/10"
                      : "border-white/10 bg-white/[0.02] hover:border-white/25"
                  }`}
                >
                  <item.icon
                    className={`h-5 w-5 ${active ? "text-[#38e8ff]" : "text-white/60"}`}
                  />
                  <div className="mt-3 font-medium text-white">
                    {item.title}
                  </div>
                  <p className="mt-1 text-xs text-white/60">{item.desc}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. Package or Guidance */}
        {startingPoint === "package" && (
          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <h2 className="font-tech-mono text-xs uppercase tracking-wider text-[#38e8ff]">
              Step 02 // Select package
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {packageOptions.map((pkg) => {
                const active = selectedPackage === pkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPackage(pkg.id)}
                    className={`rounded-xl border p-5 text-left transition ${
                      active
                        ? "border-[#38e8ff] bg-[#38e8ff]/10"
                        : "border-white/10 bg-white/[0.02] hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-white">{pkg.name}</span>
                      <span className="font-tech-mono text-xs text-[#38e8ff]">
                        {pkg.priceNote}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-white/70">{pkg.desc}</p>
                    <p className="mt-2 font-tech-mono text-[11px] text-white/50">
                      {pkg.included}
                    </p>
                    <p className="mt-1 font-tech-mono text-[11px] text-white/40">
                      Limits: {pkg.limits}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {startingPoint === "help" && (
          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <h2 className="font-tech-mono text-xs uppercase tracking-wider text-[#38e8ff]">
              Step 02 // Help Me Choose
            </h2>
            <div className="mt-5 space-y-4">
              <input
                placeholder="1. What type of business or organization do you have?"
                value={guidance.businessType}
                onChange={(e) =>
                  setGuidance({ ...guidance, businessType: e.target.value })
                }
                className="w-full rounded-lg border border-white/10 bg-[#030911] px-4 py-3 text-sm text-white placeholder:text-white/35"
              />
              <input
                placeholder="2. What do you want your website to achieve?"
                value={guidance.goal}
                onChange={(e) =>
                  setGuidance({ ...guidance, goal: e.target.value })
                }
                className="w-full rounded-lg border border-white/10 bg-[#030911] px-4 py-3 text-sm text-white placeholder:text-white/35"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  placeholder="3. Do you want to sell products online?"
                  value={guidance.sellsOnline}
                  onChange={(e) =>
                    setGuidance({ ...guidance, sellsOnline: e.target.value })
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#030911] px-4 py-3 text-sm text-white placeholder:text-white/35"
                />
                <input
                  placeholder="4. Do you need customers to create accounts?"
                  value={guidance.customerAccounts}
                  onChange={(e) =>
                    setGuidance({
                      ...guidance,
                      customerAccounts: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#030911] px-4 py-3 text-sm text-white placeholder:text-white/35"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  placeholder="5. Do you need to update content yourself?"
                  value={guidance.selfUpdate}
                  onChange={(e) =>
                    setGuidance({ ...guidance, selfUpdate: e.target.value })
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#030911] px-4 py-3 text-sm text-white placeholder:text-white/35"
                />
                <input
                  placeholder="6. Any example websites you like?"
                  value={guidance.examples}
                  onChange={(e) =>
                    setGuidance({ ...guidance, examples: e.target.value })
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#030911] px-4 py-3 text-sm text-white placeholder:text-white/35"
                />
              </div>
            </div>
          </section>
        )}

        {/* 3. Add-ons (hidden for pure custom/help if not applicable, but available for package/custom) */}
        {startingPoint !== "help" && (
          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <h2 className="font-tech-mono text-xs uppercase tracking-wider text-[#38e8ff]">
              Step 03 // Optional Add-ons
            </h2>
            <p className="mt-2 text-xs text-white/55">
              Select any extra features. Complex modules show “Custom Quotation
              Required” instead of an automatic total.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {addonOptions.map((addon) => {
                const active = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition ${
                      active
                        ? "border-[#38e8ff] bg-[#38e8ff]/10"
                        : "border-white/10 bg-white/[0.02] hover:border-white/20"
                    }`}
                  >
                    <div>
                      <div className="text-sm font-medium text-white">
                        {addon.name}
                      </div>
                      <div className="mt-1 font-tech-mono text-[11px] text-white/55">
                        {addon.price} · {addon.type}
                      </div>
                    </div>
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                        active
                          ? "border-[#38e8ff] bg-[#38e8ff] text-[#030911]"
                          : "border-white/25"
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* 4. Project details & contact */}
        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
          <h2 className="font-tech-mono text-xs uppercase tracking-wider text-[#38e8ff]">
            {startingPoint === "help" ? "Step 03" : "Step 04"} // Project
            details & contact
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <input
              required
              placeholder="Full name *"
              value={details.name}
              onChange={(e) => setDetails({ ...details, name: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-[#030911] px-4 py-3 text-sm text-white placeholder:text-white/35"
            />
            <input
              required
              type="email"
              placeholder="Email address *"
              value={details.email}
              onChange={(e) =>
                setDetails({ ...details, email: e.target.value })
              }
              className="w-full rounded-lg border border-white/10 bg-[#030911] px-4 py-3 text-sm text-white placeholder:text-white/35"
            />
            <input
              placeholder="Phone / WhatsApp"
              value={details.phone}
              onChange={(e) =>
                setDetails({ ...details, phone: e.target.value })
              }
              className="w-full rounded-lg border border-white/10 bg-[#030911] px-4 py-3 text-sm text-white placeholder:text-white/35"
            />
            <input
              placeholder="Business name"
              value={details.businessName}
              onChange={(e) =>
                setDetails({ ...details, businessName: e.target.value })
              }
              className="w-full rounded-lg border border-white/10 bg-[#030911] px-4 py-3 text-sm text-white placeholder:text-white/35"
            />
            <select
              value={details.timeline}
              onChange={(e) =>
                setDetails({ ...details, timeline: e.target.value })
              }
              className="w-full rounded-lg border border-white/10 bg-[#030911] px-4 py-3 text-sm text-white"
            >
              {timelines.map((t) => (
                <option key={t} value={t}>
                  Timeline: {t}
                </option>
              ))}
            </select>
            <select
              value={details.budget}
              onChange={(e) =>
                setDetails({ ...details, budget: e.target.value })
              }
              className="w-full rounded-lg border border-white/10 bg-[#030911] px-4 py-3 text-sm text-white"
            >
              {budgets.map((b) => (
                <option key={b} value={b}>
                  Budget: {b}
                </option>
              ))}
            </select>
          </div>

          <textarea
            required
            rows={4}
            placeholder="Tell us about your project, required functionality, approximate page count, and reference websites *"
            value={details.description}
            onChange={(e) =>
              setDetails({ ...details, description: e.target.value })
            }
            className="mt-4 w-full rounded-lg border border-white/10 bg-[#030911] px-4 py-3 text-sm text-white placeholder:text-white/35"
          />
        </section>

        {/* Review Summary */}
        <section className="rounded-2xl border border-[#38e8ff]/25 bg-[#38e8ff]/[0.04] p-6 sm:p-8">
          <h2 className="font-tech-mono text-xs uppercase tracking-wider text-[#38e8ff]">
            Review selections
          </h2>
          <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-[#030911] p-4 font-tech-mono text-xs leading-relaxed text-white/80">
            {buildSummary()}
          </pre>

          <p className="mt-4 text-xs leading-relaxed text-white/60">
            Disclaimer: The displayed amounts are an initial estimate based on
            your selections. The final price and delivery timeline will be
            confirmed after our team reviews your requirements. One-time
            development, recurring hosting/maintenance, and third-party costs
            are separate.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-xl bg-[#38e8ff] px-6 py-3.5 font-tech-mono text-xs font-semibold text-[#030911] transition hover:bg-white disabled:opacity-50"
            >
              {status === "sending" ? "Submitting..." : "$ submit_inquiry"}
              <ArrowRight className="h-4 w-4" />
            </button>

            {status === "sent" && (
              <span className="text-sm text-emerald-400">
                Inquiry saved ({reference}). We will review and contact you.
              </span>
            )}
            {status === "error" && (
              <span className="text-sm text-red-400">
                Please fill required fields or try again.
              </span>
            )}
          </div>
        </section>
      </form>

      <div className="mt-8 font-tech-mono text-xs text-white/45">
        Prefer email/contact page?{" "}
        <Link
          href="/contact"
          className="text-[#38e8ff] underline underline-offset-4"
        >
          /contact
        </Link>
      </div>
    </main>
  );
}
