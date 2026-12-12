"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Section, Reveal, Todo } from "./ui";
import { journey } from "@/content/profile";

export function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <Section id="journey" eyebrow="08 — Academic journey" title="From B.Tech to research.">
      <ol ref={ref} className="relative ml-2 space-y-10 pl-10">
        <span className="absolute bottom-2 left-[7px] top-2 w-px bg-line" aria-hidden />
        <motion.span style={{ height: reduce ? "100%" : h }} className="absolute left-[7px] top-2 w-px bg-gradient-to-b from-accent to-accent-2" aria-hidden />
        {journey.map((j, i) => (
          <li key={j.id} className="relative">
            <span className="absolute -left-[2.6rem] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent bg-bg" aria-hidden />
            <Reveal delay={i * 0.03}>
              <p className="font-mono text-xs text-accent">{j.period || (j.id === "now" ? "" : <Todo>Years to be added</Todo>)}</p>
              <h3 className="mt-1 text-lg font-medium tracking-tight">{j.title}</h3>
              <p className="text-sm text-fg/80">{j.place}</p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{j.detail}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
