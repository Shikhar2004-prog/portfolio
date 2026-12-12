"use client";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Download, Mail, ArrowDown } from "lucide-react";
import { site } from "@/content/site";
import { NeuralBackground } from "./NeuralBackground";
import { SocialLinks } from "./SocialLinks";

export function Hero() {
  const reduce = useReducedMotion();
  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: 0.1 + i * 0.09, ease: [0.22, 1, 0.36, 1] as const },
  });
  const btn = "inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-medium transition-all";

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-16">
      <div className="absolute inset-0 -z-10">
        <div className="hairline-grid absolute inset-0" />
        <div className="absolute left-1/2 top-[-10%] h-[620px] w-[900px] -translate-x-1/2 rounded-full opacity-70 blur-3xl" style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }} />
        <NeuralBackground />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="container-x py-20">
        <motion.p {...item(0)} className="eyebrow mb-6 flex items-center gap-2">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-accent" /></span>
          {site.affiliation}
        </motion.p>
        <motion.h1 {...item(1)} className="max-w-4xl text-[clamp(2.4rem,6.4vw,4.9rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
          Building Intelligent Systems.{" "}
          <span className="text-gradient sm:block">Advancing AI Research.</span>
        </motion.h1>
        <motion.p {...item(2)} className="mt-6 max-w-3xl font-mono text-[0.8rem] leading-relaxed tracking-wide text-muted sm:text-sm">
          {site.subtitle}
        </motion.p>
        <motion.p {...item(3)} className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {site.intro}
        </motion.p>

        <motion.div {...item(4)} className="mt-10 flex flex-wrap items-center gap-3">
          <a href="#publications" className={`${btn} bg-fg text-bg hover:opacity-90`}>
            View Research <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
          <a href={site.cvPath} download={site.cvFileName} className={`${btn} border border-line-strong text-fg hover:border-accent hover:text-accent`}>
            <Download className="h-4 w-4" aria-hidden /> Download CV
          </a>
          <a href="#contact" className={`${btn} text-muted hover:text-fg`}>
            <Mail className="h-4 w-4" aria-hidden /> Contact Me
          </a>
        </motion.div>

        <motion.div {...item(5)} className="mt-10">
          <SocialLinks />
        </motion.div>
      </div>

      <a href="#about" aria-label="Scroll to About" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-faint transition-colors hover:text-fg sm:block">
        <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden />
      </a>
    </section>
  );
}
