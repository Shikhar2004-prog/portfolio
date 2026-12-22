"use client";
import { useState } from "react";
import { Check, Copy, Mail, GraduationCap, Handshake, FlaskConical, Cpu, MessagesSquare } from "lucide-react";
import { Section, Reveal } from "./ui";
import { SocialLinks } from "./SocialLinks";
import { site } from "@/content/site";

const topics = [
  { icon: Handshake, t: "Research collaborations" },
  { icon: GraduationCap, t: "PhD opportunities" },
  { icon: FlaskConical, t: "Research internships" },
  { icon: Cpu, t: "AI/ML engineering roles" },
  { icon: MessagesSquare, t: "Academic discussions" },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: do nothing */
    }
  };

  return (
    <Section id="contact" eyebrow="09 — Contact" title="Let's talk research.">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <div className="card relative overflow-hidden p-8 sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl" style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }} aria-hidden />
            <p className="max-w-lg text-lg leading-relaxed text-fg/90">
              I am interested in collaborations on reliable document AI, in PhD positions, and in research or engineering roles where models must be trustworthy.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {site.email ? (
                <a href={`mailto:${site.email}`} className="inline-flex h-11 items-center gap-2 rounded-xl bg-fg px-5 text-sm font-medium text-bg hover:opacity-90">
                  <Mail className="h-4 w-4" aria-hidden /> {site.email}
                </a>
              ) : (
                <span className="placeholder-chip inline-flex h-11 items-center gap-2 px-5 text-sm" title="Set email in src/content/site.ts"><Mail className="h-4 w-4" aria-hidden /> Email address to be added</span>
              )}
              {site.email && (
                <button
                  onClick={copyEmail}
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-line-strong px-4 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
                  aria-label={copied ? "Email address copied" : "Copy email address"}
                >
                  {copied ? <Check className="h-4 w-4 text-accent" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                  {copied ? "Copied" : "Copy email"}
                </button>
              )}
              <span className="sr-only" role="status" aria-live="polite">{copied ? "Email address copied to clipboard" : ""}</span>
            </div>
            <SocialLinks className="mt-6" />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h3 className="eyebrow mb-4">Open to</h3>
          <ul className="space-y-2">
            {topics.map(({ icon: I, t }) => (
              <li key={t} className="card flex items-center gap-3 px-4 py-3.5 text-sm"><I className="h-4 w-4 text-accent" aria-hidden />{t}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
