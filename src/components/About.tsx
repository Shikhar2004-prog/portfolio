import { Section, Reveal } from "./ui";
import { publications } from "@/content/publications";
import { site } from "@/content/site";

export function About() {
  const accepted = publications.filter((p) => p.status === "accepted").length;
  const inReview = publications.filter((p) => ["submitted", "under-review", "major-revision"].includes(p.status)).length;
  const stats = [
    { k: String(accepted), v: "Accepted papers" },
    { k: String(inReview), v: "Submitted / in revision" },
    { k: "IIT Mandi", v: "PhD (Dr. Parimala Kancharla)" },
    { k: "14 months", v: "BharatGen research" },
  ];
  return (
    <Section id="about" eyebrow="01 — About" title="Research that checks its own work.">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-base leading-[1.8] text-muted sm:text-[1.05rem]">
          <p>
            I am pursuing a <span className="text-fg">PhD in Computer Science and Engineering at IIT Mandi under Dr. Parimala Kancharla</span>, where I am exploring computational optimization and the medical domain. My research asks a simple question about document AI: when an OCR system hands back a string, how do we know whether to believe it? I approach it with graph neural networks, weak supervision and statistical guarantees.
          </p>
          <p>
            From February 2025 to April 2026 I worked as a <span className="text-fg">Project Associate on the BharatGen Project at IIT Mandi</span>, where I architected FOCUS, an unsupervised OCR verification pipeline, benchmarked frontier LLMs on low-resolution OCR verification, and extended a Hindi GCN to English, which won the Best Paper Award at the BHASHA Workshop (AACL-IJCNLP 2025).</p>
          <p>
            My papers cover OCR verification, certified grading of handwritten answers and label-free evaluation. Next, I am deepening the systems side — GPU optimisation, quantisation and inference efficiency — with the goal of building AI that is both reliable and cheap enough to run at scale.
          </p>
          <p className="text-sm text-faint">Based in {site.location}. Open to research collaborations, PhD opportunities and research internships.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.v} className="card p-5">
                <dt className="sr-only">{s.v}</dt>
                <dd className="text-2xl font-semibold tracking-tight text-fg">{s.k}</dd>
                <dd className="mt-1 text-xs text-muted">{s.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
