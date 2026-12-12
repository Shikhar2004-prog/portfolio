"use client";

import { motion, useReducedMotion } from "motion/react";
import { type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";
import type { PubStatus } from "@/content/types";
import { statusMeta } from "@/content/publications";

export function Reveal({ children, delay = 0, className, y = 14 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Section({ id, eyebrow, title, intro, children, className }: {
  id: string; eyebrow: string; title: string; intro?: string; children: ReactNode; className?: string;
}) {
  return (
    <section id={id} className={cn("relative py-24 sm:py-32", className)} aria-labelledby={`${id}-title`}>
      <div className="container-x">
        <Reveal className="mb-12 max-w-2xl">
          <p className="eyebrow mb-3">{eyebrow}</p>
          <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{title}</h2>
          {intro && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

/** Mouse-follow spotlight handler for .spotlight cards */
export function spot(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

const tones: Record<string, string> = {
  emerald: "text-emerald-600 bg-emerald-500/10 border-emerald-500/25 dark:text-emerald-300",
  amber: "text-amber-700 bg-amber-500/10 border-amber-500/25 dark:text-amber-300",
  sky: "text-sky-700 bg-sky-500/10 border-sky-500/25 dark:text-sky-300",
  violet: "text-violet-700 bg-violet-500/10 border-violet-500/25 dark:text-violet-300",
  zinc: "text-muted bg-fg/5 border-line-strong",
};

export function StatusBadge({ status, label }: { status: PubStatus | "awarded"; label?: string }) {
  const meta = status === "awarded" ? { label: "Awarded", tone: "emerald", description: "Award received" } : statusMeta[status];
  return (
    <span
      title={meta.description}
      className={cn("inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.68rem] font-medium uppercase tracking-wider", tones[meta.tone])}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
      {label ?? meta.label}
    </span>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="rounded-md border border-line bg-fg/[0.03] px-2 py-0.5 font-mono text-[0.7rem] text-muted">{children}</span>;
}

/** External/internal link that degrades to a disabled chip when `href` is empty. */
export function LinkChip({ href, children, icon, label, external = true }: {
  href: string; children: ReactNode; icon?: ReactNode; label?: string; external?: boolean;
}) {
  const base = "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors";
  if (!href) {
    if (!site.showPlaceholders) return null;
    return (
      <span className={cn(base, "placeholder-chip cursor-not-allowed")} title={`${label ?? "Link"} — to be added`} aria-disabled="true">
        {icon}{children}<span className="sr-only"> (link not yet available)</span>
      </span>
    );
  }
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(base, "border-line-strong text-fg hover:border-accent hover:text-accent")}
    >
      {icon}{children}
    </a>
  );
}

export function Todo({ children }: { children: ReactNode }) {
  if (!site.showPlaceholders) return null;
  return <span className="placeholder-chip inline-block px-2 py-0.5 text-xs">{children}</span>;
}
