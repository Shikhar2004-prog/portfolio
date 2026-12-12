"use client";
import { Section, Reveal, spot } from "./ui";
import { interests } from "@/content/profile";
import { Icon } from "@/lib/icons";

export function Interests() {
  return (
    <Section id="research" eyebrow="02 — Research interests" title="Where my attention goes."
      intro="Reliable document understanding is the core. Efficient systems are where I am actively building new depth.">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {interests.map((it, i) => (
          <li key={it.id}>
            <Reveal delay={(i % 4) * 0.05} className="h-full">
              <article onMouseMove={spot} className="card spotlight group h-full p-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface-2 text-accent transition-colors group-hover:border-accent">
                    <Icon name={it.icon} className="h-5 w-5" />
                  </span>
                  {"developing" in it && it.developing && <span className="font-mono text-[0.62rem] uppercase tracking-wider text-faint">Developing</span>}
                </div>
                <h3 className="text-[0.98rem] font-medium leading-snug text-fg">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{it.body}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
