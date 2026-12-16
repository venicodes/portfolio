import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Info, Sparkles, Target } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StatusBadge } from "@/components/sections/Projects";
import { getProject, projects } from "@/data/projects";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return { title: project.title, description: project.tagline };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const hasLinks = Boolean(project.links?.demo || project.links?.repo);

  return (
    <>
      <Navbar />
      <main id="main" className="relative overflow-x-clip">
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: project.accent }}
        />

        <article className="relative mx-auto max-w-4xl px-5 pt-32 pb-24 sm:px-8 sm:pt-40">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to projects
          </Link>

          <header className="mt-8">
            <StatusBadge status={project.status} />
            <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-text sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-3 text-lg font-medium text-cyan">{project.tagline}</p>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted sm:text-lg">{project.summary}</p>
          </header>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <section className="glass glow-border min-w-0 rounded-2xl p-6 sm:p-8 md:col-span-2">
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-text">
                <Target className="h-5 w-5 text-cyan" aria-hidden="true" />
                The problem
              </h2>
              <p className="mt-4 leading-relaxed text-muted">{project.problem}</p>
            </section>

            <section className="glass glow-border min-w-0 rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-text">
                {project.status === "In Progress" ? "Features in development" : "Planned features"}
              </h2>
              <ul className="mt-5 space-y-3">
                {project.plannedFeatures.map((f) => (
                  <li key={f} className="flex gap-3 text-sm leading-relaxed text-text/90 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="flex min-w-0 flex-col gap-6">
              <section className="glass glow-border rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold text-text">Tech stack</h2>
                <ul aria-label={`${project.title} tech stack`} className="mt-5 flex flex-wrap gap-2">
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
              </section>

              <section className="glass glow-border rounded-2xl p-6 sm:p-8">
                <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-text">
                  <Sparkles className="h-5 w-5 text-cyan" aria-hidden="true" />
                  What I&apos;m learning
                </h2>
                <ul className="mt-5 space-y-3">
                  {project.learningGoals.map((g) => (
                    <li key={g} className="flex gap-3 text-sm leading-relaxed text-text/90 sm:text-base">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          {hasLinks ? (
            <div className="mt-10 flex flex-wrap gap-3">
              {project.links?.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-violet px-5 py-2.5 text-sm font-medium text-text hover:bg-violet/90"
                >
                  Live demo
                </a>
              )}
              {project.links?.repo && (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-text hover:border-violet/60"
                >
                  Source code
                </a>
              )}
            </div>
          ) : (
            <p className="mt-10 flex gap-3 rounded-xl border border-dashed border-line bg-bg-2/60 p-5 text-sm leading-relaxed text-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
              <span>
                No live demo or public repository yet. Links will be added here once this project is built and
                verified.
              </span>
            </p>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
