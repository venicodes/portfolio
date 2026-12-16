"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionShell } from "./SectionShell";
import { projects, type ProjectStatus } from "@/data/projects";

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const inProgress = status === "In Progress";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs ${
        inProgress ? "border-cyan/40 bg-cyan/10 text-cyan" : "border-violet/40 bg-violet/10 text-text"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${inProgress ? "animate-slow-pulse bg-cyan" : "bg-violet"}`}
      />
      {status}
    </span>
  );
}

export function Projects() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.12 } },
  };
  const item: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
      };

  return (
    <SectionShell
      id="projects"
      eyebrow="04 — Projects"
      title="Things I've Been Building"
      description="Practical applications combining full-stack development and AI. Each project is marked Planned or In Progress — demos and code links are added only once a project is built and verified."
    >
      <motion.ul
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        {projects.map((project) => (
          <motion.li key={project.slug} variants={item} className="min-w-0">
            <article className="glass glow-border group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-45"
                style={{ backgroundColor: project.accent }}
              />
              <div className="relative flex flex-wrap items-center justify-between gap-3">
                <StatusBadge status={project.status} />
                <span
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{ backgroundColor: project.accent, boxShadow: `0 0 14px 2px ${project.accent}99` }}
                />
              </div>

              <h3 className="relative mt-5 font-display text-2xl font-semibold text-text">{project.title}</h3>
              <p className="relative mt-2 text-sm font-medium text-cyan">{project.tagline}</p>
              <p className="relative mt-4 text-sm leading-relaxed text-muted sm:text-base">{project.summary}</p>

              <ul aria-label={`${project.title} tech stack`} className="relative mt-6 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border px-3 py-1 font-mono text-xs text-text"
                    style={{ borderColor: `${project.accent}55`, backgroundColor: `${project.accent}1a` }}
                  >
                    {s}
                  </li>
                ))}
              </ul>

              <div className="relative mt-auto pt-8">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium text-text transition-colors hover:border-violet/60 hover:bg-violet/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
                >
                  View details
                  <span className="sr-only"> about {project.title}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          </motion.li>
        ))}
      </motion.ul>
    </SectionShell>
  );
}
