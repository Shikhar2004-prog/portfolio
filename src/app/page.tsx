import type { ReactNode } from "react";
import { site } from "@/content/site";
import { publications } from "@/content/publications";
import { projects } from "@/content/projects";
import { experience, journey } from "@/content/profile";

const accepted = publications.filter((p) => p.status === "accepted");

const photos = [
  {
    src: `${site.basePath}/photos/mbcc-award.jpg`,
    alt: "Shikhar Dubey receives the Research Paper Award at MBCC 2025, IIT Mandi",
    caption: "Research Paper Award, MBCC 2025 (IIT Mandi). Paper: FOCUS, unsupervised OCR verification.",
  },
  {
    src: `${site.basePath}/photos/bhasha-best-paper.jpg`,
    alt: "Shikhar Dubey receives the Best Paper Award at the BHASHA Workshop, AACL-IJCNLP 2025",
    caption: "Best Paper Award, BHASHA Workshop, AACL-IJCNLP 2025. Paper: Multi-Feature GCN for Hindi OCR verification.",
  },
  {
    src: `${site.basePath}/photos/icvgip-workshop-talk.jpg`,
    alt: "Shikhar Dubey gives a talk as Workshop Speaker at ICVGIP",
    caption: "Workshop Speaker, ICVGIP. Talk on OCR verification pipelines and document intelligence.",
  },
];

function Links({ items }: { items: (ReactNode | false | "" | undefined)[] }) {
  return (
    <>
      {items.filter(Boolean).map((item, i) => (
        <span key={i}>{i > 0 ? " · " : ""}{item}</span>
      ))}
    </>
  );
}

export default function Home() {
  return (
    <main className="page">
      <header>
        <h1>{site.fullName}</h1>
        <p>{site.affiliation}</p>
      </header>

      <section>
        <h2>About</h2>
        <p>{site.intro}</p>
        <p>
          Email: <a href={`mailto:${site.email}`}>{site.email}</a> ·{" "}
          <a href={site.links.googleScholar}>Google Scholar</a> ·{" "}
          <a href={site.links.github}>GitHub</a> ·{" "}
          <a href={site.links.linkedin}>LinkedIn</a> ·{" "}
          <a href={site.cvPath}>CV (PDF)</a>
        </p>
      </section>

      <section>
        <h2>Papers</h2>
        <p>I have {accepted.length} accepted peer-reviewed papers.</p>
        <ol>
          {accepted.map((p) => (
            <li key={p.id}>
              <strong>{p.title}</strong>
              <br />
              <span className="muted small">
                {p.authors.join(", ")} · {p.venue}
                {p.venue.includes(String(p.year)) ? "" : `, ${p.year}`}
                {p.note && !/^Accepted at/i.test(p.note) ? ` · ${p.note}` : ""}
              </span>
              <br />
              <span className="small">
                <Links
                  items={[
                    p.pdf && <a href={p.pdf}>Paper</a>,
                    p.doi && <a href={p.doi}>DOI</a>,
                    p.code && <a href={p.code}>Code</a>,
                  ]}
                />
              </span>
            </li>
          ))}
        </ol>
        <p className="muted small">
          More papers are under review or in revision.
        </p>
      </section>

      <section>
        <h2>Projects</h2>
        <ul>
          {projects.map((p) => (
            <li key={p.id}>
              <strong>{p.title}</strong> — {p.short}.{" "}
              <Links
                items={[
                  p.demo && <a href={p.demo.url}>Demo</a>,
                  p.github && <a href={p.github}>Code</a>,
                ]}
              />
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Awards and Talks</h2>
        {photos.map((photo) => (
          <figure key={photo.src}>
            <img src={photo.src} alt={photo.alt} loading="lazy" />
            <figcaption className="muted small">{photo.caption}</figcaption>
          </figure>
        ))}
      </section>

      <section>
        <h2>Education</h2>
        <ul>
          {journey.map((e) => (
            <li key={e.id}>
              <strong>{e.title}</strong>
              {e.place ? ` — ${e.place}` : ""}{" "}
              <span className="muted small">({e.period})</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Experience</h2>
        {experience.map((e) => (
          <p key={e.org}>
            <strong>{e.role}</strong> — {e.org}{" "}
            <span className="muted small">({e.period})</span>
            <br />
            {e.summary}
          </p>
        ))}
      </section>

      <footer>
        <p className="muted small">
          Visitors:{" "}
          <img
            className="badge"
            src="https://visitor-badge.laobi.icu/badge?page_id=Shikhar2004-prog.portfolio&left_text=visitors"
            alt="Number of portfolio visitors"
            loading="lazy"
          />
        </p>
      </footer>
    </main>
  );
}
