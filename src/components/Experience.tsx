import { Section, Reveal, Tag, Todo } from "./ui";
import { experience } from "@/content/profile";
import { site } from "@/content/site";
import { Briefcase } from "lucide-react";

export function Experience() {
  return (
    <Section id="experience" eyebrow="05 — Experience" title="Professional experience">
      <ol className="relative space-y-8 border-l border-line pl-8">
        {experience.map((e) => (
          <li key={e.org} className="relative">
            <span className="absolute -left-[2.62rem] top-1 grid h-5 w-5 place-items-center rounded-full border border-line-strong bg-bg"><span className="h-2 w-2 rounded-full bg-accent" /></span>
            <Reveal>
              <article className="card p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="flex items-center gap-2 text-xl font-semibold tracking-tight"><Briefcase className="h-5 w-5 text-accent" aria-hidden />{e.org}</h3>
                    <p className="mt-1 text-sm text-fg/90">{e.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-xs text-muted">{e.period}</p>
                    {!e.exactDates && <div className="mt-1"><Todo>Exact dates to be added</Todo></div>}
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-muted">{e.summary}</p>
                <h4 className="eyebrow mb-2 mt-6">Responsibilities</h4>
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted marker:text-accent">
                  {e.responsibilities.map((r) => <li key={r}>{r}</li>)}
                </ul>
                {site.showPlaceholders && (
                  <ul className="mt-3 space-y-1.5">
                    {e.todo.map((t) => <li key={t}><Todo>To add: {t}</Todo></li>)}
                  </ul>
                )}
                <div className="mt-6 flex flex-wrap gap-1.5">{e.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
