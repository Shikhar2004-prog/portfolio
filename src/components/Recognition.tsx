import { Trophy, FileCheck2, Send } from "lucide-react";
import { Section, Reveal, StatusBadge, Todo } from "./ui";
import { recognition } from "@/content/profile";

export function Recognition() {
  return (
    <Section id="recognition" eyebrow="07 — Recognition" title="Awards & recognition"
      intro="Awards, acceptances and submissions are labelled separately so each is read for what it is.">
      <ol className="grid gap-4 md:grid-cols-2">
        {recognition.map((r, i) => {
          const Ico = r.status === "awarded" ? Trophy : r.status === "accepted" ? FileCheck2 : Send;
          return (
            <li key={r.title}>
              <Reveal delay={(i % 2) * 0.06} className="h-full">
                <article className="card flex h-full gap-4 p-6">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-accent"><Ico className="h-5 w-5" aria-hidden /></span>
                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap items-center gap-2"><StatusBadge status={r.status} /><span className="font-mono text-xs text-faint">{r.year}</span></div>
                    <h3 className="font-medium leading-snug">{r.title}</h3>
                    <p className="mt-1 text-sm text-muted">{r.venue}</p>
                    <p className="mt-2 text-sm text-faint">{r.detail || <Todo>Paper title to be added</Todo>}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
