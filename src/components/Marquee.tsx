const items = [
  "OCR Verification",
  "Document Intelligence",
  "Graph Neural Networks",
  "Vision-Language Models",
  "Medical AI",
  "Weak Supervision",
  "Diffusion Models",
  "Computational Optimization",
  "Best Paper Award · BHASHA 2025",
  "7 Accepted / Published Papers",
];

/** Thin looping keyword band. Pauses on hover; static under reduced motion. */
export function Marquee() {
  return (
    <div className="marquee border-y border-line bg-bg-elev py-4" role="presentation">
      <p className="sr-only">Research keywords: {items.join(", ")}.</p>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center gap-7 pr-7 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted">
            {items.map((it) => (
              <li key={it} className="flex shrink-0 items-center gap-7 whitespace-nowrap">
                <span>{it}</span>
                <span className="text-accent">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
