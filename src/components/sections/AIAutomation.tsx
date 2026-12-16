"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Bot, Brain, Database, Search, Terminal, Workflow, type LucideIcon } from "lucide-react";
import { SectionShell } from "./SectionShell";
import { NeuralNetworkLoader } from "@/components/3d/NeuralNetworkLoader";
import { aiTopics, type AITopicIcon } from "@/data/projects";

const ICONS: Record<AITopicIcon, LucideIcon> = {
  brain: Brain,
  database: Database,
  search: Search,
  bot: Bot,
  workflow: Workflow,
  terminal: Terminal,
};

export function AIAutomation() {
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
      id="ai"
      eyebrow="05 — AI & Automation"
      title="Exploring the Intelligence Behind Modern Applications"
      description="The AI concepts I'm currently studying and applying in my planned projects — learning by building, one step at a time."
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="order-2 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:order-1"
        >
          {aiTopics.map((topic) => {
            const Icon = ICONS[topic.icon];
            return (
              <motion.li key={topic.key} variants={item} className="glass glow-border min-w-0 rounded-2xl p-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet/30 bg-violet/10">
                  <Icon className="h-5 w-5 text-cyan" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-text">{topic.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{topic.description}</p>
              </motion.li>
            );
          })}
        </motion.ul>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 h-[340px] w-full min-w-0 sm:h-[420px] lg:order-2 lg:h-[520px]"
          aria-hidden="true"
        >
          <NeuralNetworkLoader />
        </motion.div>
      </div>
    </SectionShell>
  );
}
