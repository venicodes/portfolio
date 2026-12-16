"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Layers, Server, Sparkles, Target, type LucideIcon } from "lucide-react";
import { SectionShell } from "./SectionShell";
import { aboutContent, type AboutHighlight } from "@/data/site";

const icons: Record<AboutHighlight["icon"], LucideIcon> = {
  server: Server,
  layers: Layers,
  sparkles: Sparkles,
  target: Target,
};

export function About() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.1 } },
  };
  const item: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
      };

  return (
    <SectionShell
      id="about"
      eyebrow="01 — About"
      title="A Little About Me"
      description="4+ years of full-stack development with PHP, React and Node.js, now growing into AI application development."
    >
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-6"
        >
          {aboutContent.paragraphs.map((p) => (
            <motion.p key={p} variants={item} className="text-base leading-relaxed text-muted sm:text-lg">
              {p}
            </motion.p>
          ))}
        </motion.div>

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {aboutContent.highlights.map((h) => {
            const Icon = icons[h.icon];
            return (
              <motion.li
                key={h.title}
                variants={item}
                className="glass glow-border group rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet/30 to-cyan/20 text-cyan">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-text">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{h.body}</p>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </SectionShell>
  );
}
