"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { SectionShell } from "./SectionShell";
import { careerStages, type CareerStage } from "@/data/projects";

const STATUS: Record<
  CareerStage["status"],
  { badge: string; node: string; pill: string; chip: string; dot: string }
> = {
  done: {
    badge: "Completed foundation",
    node: "bg-violet shadow-[0_0_16px_2px_rgba(139,92,246,0.7)]",
    pill: "border-violet/40 bg-violet/10 text-text",
    chip: "border-violet/30 bg-violet/10 text-text",
    dot: "bg-violet",
  },
  current: {
    badge: "In progress",
    node: "bg-cyan shadow-[0_0_16px_2px_rgba(34,211,238,0.7)] animate-slow-pulse",
    pill: "border-cyan/40 bg-cyan/10 text-cyan",
    chip: "border-cyan/30 bg-cyan/10 text-text",
    dot: "bg-cyan animate-slow-pulse",
  },
  next: {
    badge: "Up next",
    node: "border border-dashed border-muted bg-bg",
    pill: "border-dashed border-line text-muted",
    chip: "border-dashed border-line text-muted",
    dot: "bg-muted",
  },
};

export function CareerGrowth() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.15 } },
  };
  const item: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, x: -24 },
        show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
      };

  return (
    <SectionShell
      id="career"
      eyebrow="06 — Growth"
      title="Evolution of My Development Journey"
      description="From a solid PHP foundation to modern full-stack work, with AI application development as the next step."
    >
      <motion.ol
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="relative space-y-10 border-l border-line pl-6 sm:pl-10"
      >
        {careerStages.map((stage, i) => {
          const s = STATUS[stage.status];
          return (
            <motion.li key={stage.key} variants={item} className="relative min-w-0">
              <span
                aria-hidden="true"
                className={`absolute top-7 -left-[31px] h-3 w-3 rounded-full sm:-left-[47px] ${s.node}`}
              />
              <article className="glass glow-border rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs text-muted">
                    {String(i + 1).padStart(2, "0")} · {stage.label}
                  </span>
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs ${s.pill}`}
                  >
                    <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
                    {s.badge}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-text sm:text-2xl">{stage.title}</h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{stage.description}</p>
                <ul aria-label={`${stage.title} focus areas`} className="mt-5 flex flex-wrap gap-2">
                  {stage.highlights.map((h) => (
                    <li key={h} className={`rounded-full border px-3 py-1 font-mono text-xs ${s.chip}`}>
                      {h}
                    </li>
                  ))}
                </ul>
              </article>
            </motion.li>
          );
        })}
      </motion.ol>
    </SectionShell>
  );
}
