"use client";

import { useActionState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Download, Info, Loader2, Mail, Send } from "lucide-react";
import { SectionShell } from "./SectionShell";
import { SocialLinks } from "@/components/ui/SocialIcons";
import { sendContact, type ContactField, type ContactState } from "@/app/actions/contact";
import { resume, socials } from "@/data/site";

const initialState: ContactState = { status: "idle", message: "", fieldErrors: {}, values: {} };

const FIELDS: { name: ContactField; label: string; type: "text" | "email" | "textarea"; autoComplete?: string }[] = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email address", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text" },
  { name: "message", label: "Message", type: "textarea" },
];

const inputBase =
  "mt-2 w-full rounded-xl border bg-bg-2/70 px-4 py-3 text-sm text-text placeholder:text-muted/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan disabled:opacity-60 sm:text-base";

const emailLink = socials.find((s) => s.key === "email");

export function Contact({ emailConfigured }: { emailConfigured: boolean }) {
  const [state, formAction, pending] = useActionState(sendContact, initialState);
  const reduce = useReducedMotion();

  const reveal = {
    initial: reduce ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  };

  const statusTone =
    state.status === "success"
      ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-200"
      : state.status === "idle"
        ? ""
        : "border-amber-400/40 bg-amber-400/10 text-amber-100";

  return (
    <SectionShell
      id="contact"
      eyebrow="07 — Contact"
      title="Have a Project or Opportunity in Mind?"
      description="Open to Full-Stack, PHP + React and AI Application Developer roles."
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
        <motion.div {...reveal} className="glass glow-border min-w-0 rounded-2xl p-6 sm:p-8">
          {!emailConfigured && (
            <p className="mb-6 flex gap-3 rounded-xl border border-dashed border-cyan/40 bg-cyan/5 p-4 text-sm leading-relaxed text-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
              <span>
                This form isn&apos;t connected to an email service yet, so messages won&apos;t be delivered.
                {emailLink && (
                  <>
                    {" "}
                    Please email me directly at{" "}
                    <a href={emailLink.href} className="text-cyan underline-offset-4 hover:underline">
                      {emailLink.display}
                    </a>
                    .
                  </>
                )}
              </span>
            </p>
          )}

          <form action={formAction} noValidate className="space-y-5">
            {/* Honeypot: hidden from people and assistive tech. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Company
                <input type="text" name="company" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {FIELDS.map((f) => {
                const error = state.fieldErrors[f.name];
                const errorId = `contact-${f.name}-error`;
                const common = {
                  id: `contact-${f.name}`,
                  name: f.name,
                  required: true,
                  defaultValue: state.values[f.name] ?? "",
                  "aria-invalid": error ? true : undefined,
                  "aria-describedby": error ? errorId : undefined,
                  disabled: pending,
                  className: `${inputBase} ${error ? "border-amber-400/60" : "border-line hover:border-violet/40"}`,
                };
                return (
                  <div key={`${f.name}-${state.status}-${state.message}`} className={f.type === "textarea" || f.name === "subject" ? "sm:col-span-2" : ""}>
                    <label htmlFor={common.id} className="text-sm font-medium text-text">
                      {f.label}
                    </label>
                    {f.type === "textarea" ? (
                      <textarea {...common} rows={6} className={`${common.className} resize-y`} />
                    ) : (
                      <input {...common} type={f.type} autoComplete={f.autoComplete} />
                    )}
                    {error && (
                      <p id={errorId} className="mt-2 text-xs text-amber-200">
                        {error}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={pending}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet to-blue px-6 py-3 text-sm font-medium text-text shadow-[0_0_24px_-6px_rgba(139,92,246,0.8)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan disabled:translate-y-0 disabled:opacity-70"
              >
                {pending ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
                {pending ? "Sending…" : "Send message"}
              </button>
            </div>

            <div aria-live="polite" role="status">
              {state.status !== "idle" && (
                <p className={`flex gap-3 rounded-xl border p-4 text-sm leading-relaxed ${statusTone}`}>
                  {state.status === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{state.message}</span>
                </p>
              )}
            </div>
          </form>
        </motion.div>

        <motion.aside {...reveal} className="flex min-w-0 flex-col gap-6">
          <div className="glass glow-border rounded-2xl p-6 sm:p-8">
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-text">
              <Mail className="h-5 w-5 text-cyan" aria-hidden="true" />
              Reach me directly
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Email is the quickest way to reach me. You can also connect on LinkedIn or browse my GitHub.
            </p>
            {emailLink && (
              <a
                href={emailLink.href}
                className="mt-4 inline-block break-all font-mono text-sm text-cyan underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
              >
                {emailLink.display}
              </a>
            )}
            <SocialLinks links={socials} className="mt-6" />
          </div>

          <div className="glass glow-border rounded-2xl p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-text">Resume</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              A one-page summary of my experience, skills and education.
            </p>
            <a
              href={resume.href}
              download={resume.fileName}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-violet/50 bg-violet/10 px-5 py-2.5 text-sm font-medium text-text transition-colors hover:border-violet hover:bg-violet/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download resume (PDF)
            </a>
          </div>
        </motion.aside>
      </div>
    </SectionShell>
  );
}
