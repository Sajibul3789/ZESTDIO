"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Mail, MessageSquare, Phone } from "lucide-react";

function ContactFormInner() {
  const searchParams = useSearchParams();
  const presetService = searchParams.get("service") || "";

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: presetService || "Business Website",
    message: "",
  });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const res = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setStatus("sent");
      setForm({
        name: "",
        email: "",
        projectType: "Business Website",
        message: "",
      });
    } else {
      setStatus("error");
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Left info */}
      <div className="lg:col-span-5">
        <div className="font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[#38e8ff]/85">
          [CONTACT] // START A PROJECT
        </div>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Tell us what you need.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
          Share your requirements, timeline, or questions. We will review your
          message and reply with next steps or a clear quotation.
        </p>

        <div className="mt-8 space-y-4">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <Mail className="h-5 w-5 text-[#38e8ff]" />
            <div>
              <div className="font-tech-mono text-[10px] text-white/45">
                EMAIL
              </div>
              <div className="text-sm text-white">hello@zestdio.com</div>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <Phone className="h-5 w-5 text-[#38e8ff]" />
            <div>
              <div className="font-tech-mono text-[10px] text-white/45">
                PHONE / WHATSAPP
              </div>
              <div className="text-sm text-white">Available on request</div>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <MessageSquare className="h-5 w-5 text-[#38e8ff]" />
            <div>
              <div className="font-tech-mono text-[10px] text-white/45">
                NOT SURE WHAT TO PICK?
              </div>
              <div className="text-sm text-white">
                Use the{" "}
                <Link
                  href="/project-builder"
                  className="text-[#38e8ff] underline"
                >
                  Project Builder
                </Link>{" "}
                for guided selection.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="lg:col-span-7">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-tech-mono text-[10px] uppercase text-white/60">
                Full Name *
              </label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="w-full rounded-lg border border-white/10 bg-[#030911] px-4 py-3 text-sm text-white placeholder:text-white/35"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-tech-mono text-[10px] uppercase text-white/60">
                Email Address *
              </label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
                className="w-full rounded-lg border border-white/10 bg-[#030911] px-4 py-3 text-sm text-white placeholder:text-white/35"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block font-tech-mono text-[10px] uppercase text-white/60">
              Project Type *
            </label>
            <select
              value={form.projectType}
              onChange={(e) =>
                setForm({ ...form, projectType: e.target.value })
              }
              className="w-full rounded-lg border border-white/10 bg-[#030911] px-4 py-3 text-sm text-white"
            >
              <option>Business Website</option>
              <option>E-commerce</option>
              <option>Portfolio Website</option>
              <option>Landing Page</option>
              <option>Web Application</option>
              <option>Educational Website</option>
              <option>Website Redesign</option>
              <option>Maintenance & Support</option>
              <option>Custom Project</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block font-tech-mono text-[10px] uppercase text-white/60">
              Project Details *
            </label>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Describe your goals, required features, approximate page count, timeline, and any reference websites..."
              className="w-full rounded-lg border border-white/10 bg-[#030911] px-4 py-3 text-sm text-white placeholder:text-white/35"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center gap-2 rounded-xl bg-[#38e8ff] px-6 py-3.5 font-tech-mono text-xs font-semibold text-[#030911] transition hover:bg-white disabled:opacity-50"
          >
            {status === "sending" ? "Sending..." : "$ submit_inquiry"}
            <ArrowRight className="h-4 w-4" />
          </button>

          {status === "sent" && (
            <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-300">
              Thank you! Your inquiry has been saved. We will contact you soon.
            </p>
          )}
          {status === "error" && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
              Something went wrong. Please check your fields and try again.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 pt-32 pb-24 sm:px-8 md:px-12 md:pt-36">
      <Suspense
        fallback={<div className="text-sm text-white/50">Loading form...</div>}
      >
        <ContactFormInner />
      </Suspense>
    </main>
  );
}
