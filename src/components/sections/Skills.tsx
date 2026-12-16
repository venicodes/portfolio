"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { SectionShell } from "./SectionShell";
import { TechnologyOrbitLoader } from "@/components/3d/TechnologyOrbitLoader";
import { skillGroups } from "@/data/site";

export function Skills() {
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
      id="skills"
      eyebrow="03 — Skills"
      title="Technologies I Work With"
      description="From a professional PHP and MySQL foundation to React, TypeScript and AI tooling."
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[380px] w-full min-w-0 sm:h-[460px] lg:h-[520px]"
          aria-hidden="true"
        >
          <TechnologyOrbitLoader />
        </motion.div>

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="min-w-0 space-y-5"
        >
          {skillGroups.map((group) => (
            <motion.li key={group.key} variants={item} className="glass glow-border rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{ backgroundColor: group.accent, boxShadow: `0 0 14px 2px ${group.accent}99` }}
                />
                <h3 className="font-display text-lg font-semibold text-text">{group.title}</h3>
              </div>
              <p className="mt-2 text-sm text-muted">{group.description}</p>
              <ul aria-label={`${group.title} skills`} className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border px-3 py-1 font-mono text-xs text-text"
                    style={{ borderColor: `${group.accent}55`, backgroundColor: `${group.accent}1a` }}
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </SectionShell>
  );
}
