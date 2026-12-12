"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X, Layers, Play } from "lucide-react";
import { Section, Reveal, StatusBadge, Tag, LinkChip, Todo, spot } from "./ui";
import { projects } from "@/content/projects";
import { publications } from "@/content/publications";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";

function GithubGlyph() {
  return <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.38 7.86 10.9.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" /></svg>;
}

function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const paper = publications.find((x) => x.id === p.paperId);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); prev?.focus(); };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[60] grid place-items-end sm:place-items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button aria-label="Close project details" onClick={onClose} className="absolute inset-0 bg-black/60 backdrop-blur-sm" tabIndex={-1} />
      <motion.div role="dialog" aria-modal="true" aria-labelledby="proj-title"
        initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[92svh] w-full overflow-y-auto rounded-t-3xl border border-line-strong bg-elev shadow-2xl sm:max-w-3xl sm:rounded-3xl">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-elev/90 p-6 backdrop-blur">
          <div>
            <div className="mb-2 flex items-center gap-2">{p.status && <StatusBadge status={p.status} />}</div>
            <h3 id="proj-title" className="text-2xl font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-1 text-sm text-muted">{p.tagline}</p>
          </div>
          <button ref={closeRef} onClick={onClose} aria-label="Close" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line text-muted hover:text-fg"><X className="h-4 w-4" aria-hidden /></button>
        </div>
        <div className="space-y-8 p-6 text-sm leading-relaxed">
          <div><h4 className="eyebrow mb-2">Problem</h4><p className="text-muted">{p.problem}</p></div>
          <div><h4 className="eyebrow mb-2">Methodology</h4><ul className="list-disc space-y-1.5 pl-5 text-muted marker:text-accent">{p.methodology.map((m) => <li key={m}>{m}</li>)}</ul></div>
          <div><h4 className="eyebrow mb-2">Technical contributions</h4><ul className="list-disc space-y-1.5 pl-5 text-muted marker:text-accent">{p.contributions.map((m) => <li key={m}>{m}</li>)}</ul></div>
          <div>
            <h4 className="eyebrow mb-2">Results</h4>
            {p.results.length ? (
              <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">{p.results.map((r) => <div key={r.label} className="card p-4"><dd className="text-xl font-semibold">{r.value}</dd><dt className="text-xs text-muted">{r.label}</dt></div>)}</dl>
            ) : <Todo>Verified metrics to be added</Todo>}
          </div>
          <div><h4 className="eyebrow mb-2">Technologies</h4><div className="flex flex-wrap gap-1.5">{p.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div></div>
          <div className="flex flex-wrap items-center gap-2 border-t border-line pt-6">
            <LinkChip href={p.github} label="GitHub repository" icon={<GithubGlyph />}>GitHub</LinkChip>
            {paper && <LinkChip href="#publications" external={false} icon={<Layers className="h-3.5 w-3.5" aria-hidden />}>Related paper</LinkChip>}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [sel, setSel] = useState<Project | null>(null);
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section id="projects" eyebrow="04 — Research projects" title="Projects" intro="LOCUS and UDP-GAT are the core of my current work. Select a project for the problem, method and contributions.">
      <div className="grid gap-5 lg:grid-cols-2">
        {featured.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08} className="h-full">
            <article id={`project-${p.id}`} onMouseMove={spot} className="card spotlight group flex h-full flex-col overflow-hidden p-7 sm:p-8">
              <div className="mb-6 flex items-center justify-between">{p.status && <StatusBadge status={p.status} />}<span className="font-mono text-[0.65rem] uppercase tracking-wider text-accent">Featured</span></div>
              <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">{p.title}</h3>
              <p className="mt-2 text-base text-fg/90">{p.short}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{p.problem}</p>
              <div className="mt-6 flex flex-wrap gap-1.5">{p.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
              <div className="mt-auto flex items-center justify-between gap-3 pt-8">
                <button onClick={() => setSel(p)} className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
                  Read details <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </button>
                <div className="flex items-center gap-2">
                  {p.demo && <a href={`#demo-${p.id}`} className="inline-flex items-center gap-1.5 rounded-lg border border-accent/50 px-2.5 py-1 text-xs font-medium text-accent hover:bg-accent/10"><Play className="h-3.5 w-3.5" aria-hidden />Live demo</a>}
                  <LinkChip href={p.github} label="GitHub" icon={<GithubGlyph />}>GitHub</LinkChip>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      {projects.filter((p) => p.demo).map((p) => (
        <Reveal key={`demo-${p.id}`}>
          <div id={`demo-${p.id}`} className="card mt-5 scroll-mt-24 overflow-hidden p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="flex items-center gap-2 text-xl font-semibold tracking-tight"><Play className="h-5 w-5 text-accent" aria-hidden />{p.demo!.title}</h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">{p.demo!.description}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a href={p.demo!.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-accent/50 px-3 py-1.5 text-sm font-medium text-accent hover:bg-accent/10">Open full demo <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
                {p.demo!.video && <a href={p.demo!.video} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong px-3 py-1.5 text-sm text-muted hover:text-fg">Demo video (2.5 min)</a>}
              </div>
            </div>
            <iframe src={p.demo!.url} title={p.demo!.title} loading="lazy" className="mt-5 h-[78svh] min-h-[560px] w-full rounded-xl border border-line bg-white" />
          </div>
        </Reveal>
      ))}
      <div className={cn("mt-5 grid gap-5 sm:grid-cols-2", rest.length > 2 ? "lg:grid-cols-3" : "")}>
        {rest.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06} className="h-full">
            <article id={`project-${p.id}`} onMouseMove={spot} className="card spotlight flex h-full flex-col p-6">
              {p.status && <StatusBadge status={p.status} />}
              <h3 className="mt-4 text-lg font-medium leading-snug">{p.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{p.short}</p>
              <button onClick={() => setSel(p)} className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-accent hover:underline">
                Details <ArrowUpRight className="h-4 w-4" aria-hidden />
              </button>
            </article>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>{sel && <ProjectModal p={sel} onClose={() => setSel(null)} />}</AnimatePresence>
    </Section>
  );
}
