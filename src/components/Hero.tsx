"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Download, Mail, ArrowDown, Search } from "lucide-react";
import { site } from "@/content/site";
import { publications } from "@/content/publications";
import { NeuralBackground } from "./NeuralBackground";
import { SocialLinks } from "./SocialLinks";

const ROLES = ["OCR verification", "graph neural networks", "trustworthy medical AI", "vision-language models", "computational optimization"];

function Typer() {
  const reduce = useReducedMotion();
  const [text, setText] = useState(ROLES[0]);
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const full = ROLES[i % ROLES.length];
    let t: number;
    if (!del) {
      if (text.length < full.length) t = window.setTimeout(() => setText(full.slice(0, text.length + 1)), 52);
      else t = window.setTimeout(() => setDel(true), 1600);
    } else if (text.length > 0) {
      t = window.setTimeout(() => setText(full.slice(0, text.length - 1)), 26);
    } else {
      setDel(false);
      setI((v) => v + 1);
      t = window.setTimeout(() => {}, 180);
    }
    return () => window.clearTimeout(t);
  }, [text, del, i, reduce]);

  return (
    <span className="font-mono text-accent">
      {text}
      <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-accent" aria-hidden />
    </span>
  );
}

function CountUp({ to }: { to: number }) {
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (reduce) {
      setV(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const dur = 1100;
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / dur);
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // Fallback: land on the final value even if animation frames are paused (hidden tab).
    const fallback = window.setTimeout(() => setV(to), dur + 250);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(fallback);
    };
  }, [to, reduce]);
  return <>{v}</>;
}

export function Hero() {
  const reduce = useReducedMotion();
  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: 0.1 + i * 0.09, ease: [0.22, 1, 0.36, 1] as const },
  });
  const btn = "inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-medium transition-all";

  const accepted = publications.filter((p) => p.status === "accepted").length;
  const inReview = publications.filter((p) => ["submitted", "under-review", "major-revision"].includes(p.status)).length;
  const stats = [
    { value: accepted, label: "Accepted / published" },
    { value: inReview, label: "Submitted / in review" },
    { value: 2, label: "Paper awards" },
    { value: 1, label: "Journal published" },
  ];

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
        <motion.p {...item(4)} className="mt-5 font-mono text-xs text-muted sm:text-sm">
          <span className="text-faint">Working on </span>
          <span className="text-faint">→ </span>
          <Typer />
        </motion.p>

        <motion.div {...item(5)} className="mt-9 flex flex-wrap items-center gap-3">
          <a href="#publications" className={`${btn} bg-fg text-bg hover:opacity-90`}>
            View Research <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
          <a href={site.cvPath} download={site.cvFileName} className={`${btn} border border-line-strong text-fg hover:border-accent hover:text-accent`}>
            <Download className="h-4 w-4" aria-hidden /> Download CV
          </a>
          <a href="#contact" className={`${btn} text-muted hover:text-fg`}>
            <Mail className="h-4 w-4" aria-hidden /> Contact Me
          </a>
          <button
            onClick={() => window.dispatchEvent(new Event("open-command"))}
            className={`${btn} hidden border border-line text-muted hover:border-line-strong hover:text-fg sm:inline-flex`}
            aria-label="Search this site (Command or Control K)"
          >
            <Search className="h-4 w-4" aria-hidden /> Search <span className="kbd ml-1">⌘K</span>
          </button>
        </motion.div>

        <motion.dl {...item(6)} className="mt-10 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-bg/70 px-4 py-3 backdrop-blur-sm">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-2xl font-semibold tracking-tight text-fg">
                <CountUp to={s.value} />
              </dd>
              <dd className="mt-0.5 text-xs text-muted">{s.label}</dd>
            </div>
          ))}
        </motion.dl>

        <motion.div {...item(7)} className="mt-8">
          <SocialLinks />
        </motion.div>
      </div>

      <a href="#about" aria-label="Scroll to About" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-faint transition-colors hover:text-fg sm:block">
        <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden />
      </a>
    </section>
  );
}
