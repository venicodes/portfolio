"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, CalendarDays, CheckCircle2, PencilLine } from "lucide-react";
import { SectionShell } from "./SectionShell";
import { experience } from "@/data/site";

export function Experience() {
  const reduce = useReducedMotion();

  return (
    <SectionShell
      id="experience"
      eyebrow="02 — Experience"
      title="My Professional Journey"
      description="From internships to four years as a software development engineer, building SaaS products and client websites."
    >
      <ol className="relative space-y-10 border-l border-line pl-6 sm:pl-10">
        {experience.map((entry) => (
          <motion.li
            key={`${entry.role}-${entry.company}`}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Timeline node */}
            <span
              aria-hidden="true"
              className="absolute top-7 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full bg-violet shadow-[0_0_16px_2px_rgba(139,92,246,0.7)] sm:-left-[47px]"
            />

            <article className="glass glow-border rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-text sm:text-2xl">
                    <Briefcase className="h-5 w-5 text-cyan" aria-hidden="true" />
                    {entry.role}
                  </h3>
                  <p className="mt-1 text-base text-muted">{entry.company}</p>
                </div>
                <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  {entry.dates}
                </p>
              </div>

              {entry.isPlaceholder && (
                <p className="mt-4 inline-flex items-center gap-2 rounded-md border border-dashed border-cyan/40 bg-cyan/5 px-3 py-1.5 font-mono text-xs text-cyan">
                  <PencilLine className="h-3.5 w-3.5" aria-hidden="true" />
                  Placeholder — edit in src/data/site.ts
                </p>
              )}

              <p className="mt-5 leading-relaxed text-muted">{entry.summary}</p>

              <ul className="mt-5 space-y-3">
                {entry.responsibilities.map((r) => (
                  <li key={r} className="flex gap-3 text-sm leading-relaxed text-text/90 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>

              <ul aria-label="Technologies used" className="mt-6 flex flex-wrap gap-2">
                {entry.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-violet/30 bg-violet/10 px-3 py-1 font-mono text-xs text-text"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          </motion.li>
        ))}
      </ol>
    </SectionShell>
  );
}
