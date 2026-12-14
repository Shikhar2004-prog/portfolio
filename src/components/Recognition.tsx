import { Trophy, FileCheck2, Send } from "lucide-react";
import { Section, Reveal, StatusBadge, Todo } from "./ui";
import { recognition } from "@/content/profile";

const photos = [
  { src: "/portfolio/photos/bhasha-best-paper.jpg", alt: "Receiving the Best Paper Award certificate at the BHASHA Workshop, AACL-IJCNLP 2025", caption: "Receiving the Best Paper Award — BHASHA Workshop, AACL-IJCNLP 2025", pos: "center" },
  { src: "/portfolio/photos/aacl-mumbai.jpg", alt: "At IJCNLP-AACL 2025, Mumbai, in front of the conference photo frame", caption: "At IJCNLP-AACL 2025, Mumbai (December 20–24)", pos: "50% 36%" },
  { src: "/portfolio/photos/aacl-stage.jpg", alt: "On stage presenting at IJCNLP-AACL 2025", caption: "On stage at IJCNLP-AACL 2025", pos: "center" },
  { src: "/portfolio/photos/icvgip-workshop-talk.jpg", alt: "Presenting OCR verification research as a workshop speaker at ICVGIP, IIT Mandi", caption: "Workshop speaker — ICVGIP, IIT Mandi", pos: "center" },
  { src: "/portfolio/photos/mbcc-presenting.jpg", alt: "Presenting the FOCUS paper at MBCC 2025, IIT Mandi", caption: "Presenting FOCUS — MBCC 2025, IIT Mandi", pos: "50% 25%" },
  { src: "/portfolio/photos/mbcc-award.jpg", alt: "With the Research Paper Award certificate for FOCUS at MBCC 2025, IIT Mandi", caption: "Research Paper Award for FOCUS — MBCC 2025, IIT Mandi", pos: "50% 60%" },
];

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
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {photos.map((ph, i) => (
          <Reveal key={ph.src} delay={i * 0.06} className="h-full">
            <figure className="card h-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ph.src} alt={ph.alt} loading="lazy" style={{ objectPosition: ph.pos }} className="aspect-[4/3] w-full object-cover" />
              <figcaption className="p-4 text-sm text-muted">{ph.caption}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
