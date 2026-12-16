"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { HeroSceneLoader } from "@/components/3d/HeroSceneLoader";
import { heroContent, resume } from "@/data/site";

export function Hero() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.12, delayChildren: reduce ? 0 : 0.15 } },
  };
  const item: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
      };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] items-center pt-24 pb-16 lg:pt-28"
    >
      {/* Background decoration, clipped so it never causes horizontal overflow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid absolute inset-0 opacity-60" />
        <div className="absolute -top-32 left-[-10%] h-[420px] w-[420px] rounded-full bg-violet/25 blur-[120px]" />
        <div className="absolute right-[-10%] bottom-0 h-[380px] w-[380px] rounded-full bg-cyan/15 blur-[120px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-2xl">
          <motion.p variants={item} className="eyebrow">
            {heroContent.greeting}
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={item}
            className="text-gradient mt-4 font-display text-5xl leading-[1.02] font-semibold tracking-tight sm:text-6xl lg:text-7xl"
          >
            {heroContent.name}
          </motion.h1>

          <motion.p variants={item} className="mt-5 font-mono text-sm tracking-wide text-cyan sm:text-base">
            {heroContent.role}
          </motion.p>

          <motion.p variants={item} className="mt-6 font-display text-2xl leading-snug font-medium sm:text-3xl">
            <span className="block text-text">{heroContent.tagline[0]}</span>
            <span className="text-gradient-accent block">{heroContent.tagline[1]}</span>
          </motion.p>

          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {heroContent.intro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet to-blue px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-6px_rgba(139,92,246,0.7)] transition hover:shadow-[0_0_40px_-4px_rgba(34,211,238,0.6)]"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>

            {resume.isPlaceholder ? (
              <button
                type="button"
                disabled
                title="Resume PDF not added yet"
                className="glass inline-flex cursor-not-allowed items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-muted"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Resume coming soon
              </button>
            ) : (
              <a
                href={resume.href}
                download={resume.fileName}
                className="glass glow-border inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-text transition hover:text-cyan"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            )}
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative h-[380px] w-full sm:h-[480px] lg:h-[560px]"
        >
          <HeroSceneLoader />
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-[0.2em] text-muted transition hover:text-text sm:flex"
      >
        <span className="font-mono uppercase">Scroll</span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-line pt-1.5">
          <span className="animate-scroll-dot h-1.5 w-1 rounded-full bg-cyan" />
        </span>
      </a>
    </section>
  );
}
