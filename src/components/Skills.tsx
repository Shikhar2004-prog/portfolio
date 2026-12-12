import { Section, Reveal } from "./ui";
import { skills } from "@/content/profile";
import { Icon } from "@/lib/icons";
import { cn } from "@/lib/utils";

export function Skills() {
  return (
    <Section id="skills" eyebrow="06 — Skills" title="Technical skills"
      intro="Tools and methods I have used in research and in work. Skills I am still building are marked separately.">
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map((g, i) => (
          <Reveal key={g.category} delay={i * 0.05} className="h-full">
            <section className="card h-full p-6" aria-labelledby={`sk-${g.category}`}>
              <h3 id={`sk-${g.category}`} className="mb-5 flex items-center gap-2.5 text-base font-medium">
                <Icon name={g.icon} className="h-4 w-4 text-accent" />{g.category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s.name} className={cn("rounded-lg border px-3 py-1.5 text-sm",
                    s.level === "core" ? "border-line-strong bg-surface-2 text-fg" : "border-dashed border-line-strong text-muted")}>
                    {s.name}{s.level === "developing" && <span className="ml-2 font-mono text-[0.6rem] uppercase tracking-wider text-accent">developing</span>}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
