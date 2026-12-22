"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Section, Reveal } from "./ui";
import { journey } from "@/content/profile";
import { cn } from "@/lib/utils";

export function Journey() {
  const [active, setActive] = useState(journey.length - 1);
  const reduce = useReducedMotion();
  const step = journey[active];
  const stepBtn = "inline-flex h-9 items-center gap-1.5 rounded-lg border border-line-strong px-3 text-xs font-medium text-fg transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-line-strong disabled:hover:text-fg";

  return (
    <Section id="journey" eyebrow="08 — Academic journey" title="From B.Tech to research."
      intro="Select a milestone to see the details.">
      <div className="grid gap-6 lg:grid-cols-[330px_1fr]">
        <Reveal>
          <ol className="relative space-y-1.5 border-l border-line pl-5" role="tablist" aria-label="Academic milestones" aria-orientation="vertical">
            {journey.map((j, i) => (
              <li key={j.id}>
                <button
                  role="tab"
                  id={`journey-tab-${j.id}`}
                  aria-selected={active === i}
                  aria-controls="journey-panel"
                  tabIndex={active === i ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") { e.preventDefault(); const n = (i + 1) % journey.length; setActive(n); document.getElementById(`journey-tab-${journey[n].id}`)?.focus(); }
                    if (e.key === "ArrowUp") { e.preventDefault(); const n = (i - 1 + journey.length) % journey.length; setActive(n); document.getElementById(`journey-tab-${journey[n].id}`)?.focus(); }
                  }}
                  className={cn(
                    "group relative w-full rounded-xl border px-4 py-3 text-left transition-colors",
                    active === i ? "border-accent/50 bg-surface-2" : "border-transparent hover:border-line hover:bg-surface"
                  )}
                >
                  <span
                    className={cn(
                      "absolute -left-[1.9rem] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 transition-all",
                      active === i ? "scale-125 border-accent bg-accent" : "border-line-strong bg-bg group-hover:border-accent"
                    )}
                    aria-hidden
                  />
                  <span className={cn("block font-mono text-[0.68rem]", active === i ? "text-accent" : "text-faint")}>{j.period}</span>
                  <span className={cn("mt-0.5 block text-sm font-medium leading-snug", active === i ? "text-fg" : "text-muted")}>{j.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.08} className="h-full">
          <div className="card relative h-full overflow-hidden p-7 sm:p-9" role="tabpanel" id="journey-panel" aria-labelledby={`journey-tab-${step.id}`}>
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl" style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }} aria-hidden />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step.id}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-mono text-xs text-accent">{step.period}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{step.title}</h3>
                <p className="mt-1.5 text-base text-fg/85">{step.place}</p>
                {step.detail && <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{step.detail}</p>}
                <div className="mt-8 flex items-center gap-2">
                  <button className={stepBtn} onClick={() => setActive((active - 1 + journey.length) % journey.length)} disabled={active === 0}>
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Previous
                  </button>
                  <button className={stepBtn} onClick={() => setActive((active + 1) % journey.length)} disabled={active === journey.length - 1}>
                    Next <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </button>
                  <span className="ml-auto font-mono text-xs text-faint">{active + 1} / {journey.length}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
