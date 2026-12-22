"use client";
import { useMemo, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Link2 } from "lucide-react";
import { publications, statusMeta } from "@/content/publications";
import type { Publication } from "@/content/types";
import { cn } from "@/lib/utils";

type ThemeId = "ocr" | "gnn" | "vlm" | "trust" | "med";

const THEMES: { id: ThemeId; lines: string[]; label: string; blurb: string; x: number; y: number }[] = [
  { id: "ocr", lines: ["OCR &", "Documents"], label: "OCR & Document Intelligence", blurb: "Recognising degraded, low-resolution and handwritten text, and knowing when the recogniser is wrong.", x: 240, y: 140 },
  { id: "gnn", lines: ["Graph Neural", "Networks"], label: "Graph Neural Networks", blurb: "Words, characters and documents as graphs, so attention and message passing can reason about errors.", x: 600, y: 110 },
  { id: "vlm", lines: ["Vision-", "Language"], label: "Vision-Language & Multimodal AI", blurb: "Models that use the pixels, not only the prior — and ways to measure and train for that.", x: 770, y: 310 },
  { id: "trust", lines: ["ML & Trust"], label: "Machine Learning & Trust", blurb: "Weak supervision, calibration, conformal guarantees and label-free evaluation.", x: 290, y: 420 },
  { id: "med", lines: ["Medical AI"], label: "Medical AI", blurb: "Radiology reports, CT and X-ray: interpretable models and trustworthy evaluation.", x: 600, y: 470 },
];

const AREA_TO_THEME: Record<string, ThemeId> = {
  OCR: "ocr",
  "Document Intelligence": "ocr",
  "Graph Neural Networks": "gnn",
  "Multimodal AI": "vlm",
  "Computer Vision": "vlm",
  "Medical AI": "med",
  "Machine Learning": "trust",
};

const W = 960;
const H = 580;
const PAD_X = 74;
const PAD_TOP = 50;
const PAD_BOTTOM = 66;
const THEME_R = 34;
const PAPER_R = 11;

function themesOf(p: Publication): ThemeId[] {
  const out: ThemeId[] = [];
  for (const a of p.areas) {
    const t = AREA_TO_THEME[a];
    if (t && !out.includes(t)) out.push(t);
  }
  return out;
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

type GNode = { id: string; kind: "theme" | "paper"; refId: string; x: number; y: number };

/** Deterministic mini force layout: theme nodes stay pinned, papers relax around them. */
function computeLayout(): { nodes: GNode[]; edges: [string, string][] } {
  const themeNodes: GNode[] = THEMES.map((t) => ({ id: `t:${t.id}`, kind: "theme", refId: t.id, x: t.x, y: t.y }));
  const paperNodes: GNode[] = publications.map((p, i) => {
    const ts = themesOf(p);
    let cx = 0;
    let cy = 0;
    for (const t of ts) {
      const th = THEMES.find((x) => x.id === t)!;
      cx += th.x;
      cy += th.y;
    }
    cx /= Math.max(1, ts.length);
    cy /= Math.max(1, ts.length);
    const ang = (i / publications.length) * Math.PI * 2 + 0.4;
    return {
      id: `p:${p.id}`,
      kind: "paper",
      refId: p.id,
      x: clamp(cx + Math.cos(ang) * 120, PAD_X, W - PAD_X),
      y: clamp(cy + Math.sin(ang) * 110, PAD_TOP, H - PAD_BOTTOM),
    };
  });

  const edges: [string, string][] = publications.flatMap((p) => themesOf(p).map((t) => [`p:${p.id}`, `t:${t}`] as [string, string]));
  const byId = new Map<string, GNode>([...themeNodes, ...paperNodes].map((n) => [n.id, n]));

  for (let iter = 0; iter < 260; iter++) {
    const force = new Map(paperNodes.map((n) => [n.id, { x: 0, y: 0 }]));
    // Repulsion between paper nodes and between papers and pinned themes.
    for (const a of paperNodes) {
      const fa = force.get(a.id)!;
      for (const b of [...themeNodes, ...paperNodes]) {
        if (a === b) continue;
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d = Math.hypot(dx, dy) || 0.01;
        const minD = b.kind === "theme" ? THEME_R + PAPER_R + 34 : PAPER_R * 2 + 44;
        if (d < minD) {
          const push = ((minD - d) / d) * 0.45;
          fa.x += dx * push;
          fa.y += dy * push;
        }
      }
    }
    // Spring pull along edges.
    for (const [pid, tid] of edges) {
      const a = byId.get(pid)!;
      const b = byId.get(tid)!;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 0.01;
      const pull = ((d - 108) / d) * 0.05;
      const fa = force.get(a.id)!;
      fa.x += dx * pull;
      fa.y += dy * pull;
    }
    for (const n of paperNodes) {
      const f = force.get(n.id)!;
      f.x += (W / 2 - n.x) * 0.004;
      f.y += (H / 2 - n.y) * 0.004;
      n.x = clamp(n.x + clamp(f.x, -7, 7), PAD_X, W - PAD_X);
      n.y = clamp(n.y + clamp(f.y, -7, 7), PAD_TOP, H - PAD_BOTTOM);
    }
  }

  return { nodes: [...themeNodes, ...paperNodes], edges };
}

function openInPublications(id: string) {
  document.getElementById("publications")?.scrollIntoView({ behavior: "smooth", block: "start" });
  window.dispatchEvent(new CustomEvent("open-pub", { detail: id }));
}

export function ResearchGraph() {
  const { nodes, edges } = useMemo(computeLayout, []);
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);

  const focusId = hover ?? pinned;
  const neighbours = useMemo(() => {
    if (!focusId) return null;
    const set = new Set<string>([focusId]);
    for (const [a, b] of edges) {
      if (a === focusId) set.add(b);
      if (b === focusId) set.add(a);
    }
    return set;
  }, [focusId, edges]);

  const selectedTheme = pinned?.startsWith("t:") ? THEMES.find((t) => t.id === pinned.slice(2)) : undefined;
  const selectedPaper = pinned?.startsWith("p:") ? publications.find((p) => p.id === pinned.slice(2)) : undefined;
  const selectedThemePapers = selectedTheme ? publications.filter((p) => themesOf(p).includes(selectedTheme.id)) : [];

  const togglePin = (id: string) => setPinned((cur) => (cur === id ? null : id));
  const onNodeKey = (e: KeyboardEvent<SVGGElement>, id: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      togglePin(id);
    }
  };

  const paperById = useMemo(() => new Map(publications.map((p) => [p.id, p])), []);

  return (
    <div className="card overflow-hidden">
      <div className="grid lg:grid-cols-[1.55fr_1fr]">
        {/* Graph */}
        <div className="relative min-w-0 border-b border-line lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between gap-3 px-5 pt-4 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-faint">
            <span>
              {THEMES.length} themes · {publications.length} papers
            </span>
            <span className="sm:hidden">tap a node</span>
            <span className="hidden sm:inline">hover to trace · click to pin</span>
          </div>
          <div className="no-scrollbar overflow-x-auto">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full min-w-[640px] select-none"
            role="group"
            aria-label="Research map: themes linked to papers. Select a node to see details."
          >
            <defs>
              <radialGradient id="rg-theme" cx="50%" cy="35%" r="75%">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.34" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.06" />
              </radialGradient>
              <radialGradient id="rg-paper-on" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.55" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.08" />
              </radialGradient>
            </defs>

            <rect x="0" y="0" width={W} height={H} fill="transparent" onClick={() => setPinned(null)} />

            {/* Edges */}
            {edges.map(([a, b]) => {
              const na = nodes.find((n) => n.id === a)!;
              const nb = nodes.find((n) => n.id === b)!;
              const on = !!focusId && (a === focusId || b === focusId);
              return (
                <line
                  key={`${a}-${b}`}
                  x1={na.x}
                  y1={na.y}
                  x2={nb.x}
                  y2={nb.y}
                  stroke={on ? "var(--accent)" : "var(--border-strong)"}
                  strokeWidth={on ? 1.6 : 1}
                  strokeOpacity={on ? 0.85 : neighbours ? 0.25 : 0.55}
                  className="transition-all duration-200"
                />
              );
            })}

            {/* Nodes */}
            {nodes.map((n) => {
              if (n.kind === "theme") {
                const t = THEMES.find((x) => x.id === n.refId)!;
                const on = focusId === n.id;
                const dim = neighbours && !neighbours.has(n.id);
                return (
                  <g
                    key={n.id}
                    tabIndex={0}
                    role="button"
                    aria-label={`Theme: ${t.label}. ${on ? "Pinned." : "Press Enter to pin."}`}
                    aria-pressed={pinned === n.id}
                    onMouseEnter={() => setHover(n.id)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(n.id)}
                    onBlur={() => setHover(null)}
                    onClick={() => togglePin(n.id)}
                    onKeyDown={(e) => onNodeKey(e, n.id)}
                    className="cursor-pointer outline-none transition-opacity duration-200"
                    style={{ opacity: dim ? 0.28 : 1 }}
                  >
                    {on && <circle cx={n.x} cy={n.y} r={THEME_R + 12} fill="var(--accent)" opacity="0.12" />}
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={THEME_R}
                      fill="url(#rg-theme)"
                      stroke={on || pinned === n.id ? "var(--accent)" : "var(--border-strong)"}
                      strokeWidth={on ? 2 : 1.2}
                      className="transition-all duration-200"
                    />
                    {t.lines.map((line, li) => (
                      <text
                        key={line}
                        x={n.x}
                        y={n.y + (t.lines.length === 1 ? 5 : li === 0 ? -3 : 14)}
                        textAnchor="middle"
                        fontSize="15"
                        fontWeight="600"
                        fill="var(--fg)"
                        style={{ pointerEvents: "none" }}
                      >
                        {line}
                      </text>
                    ))}
                    <text
                      x={n.x}
                      y={n.y + THEME_R + 22}
                      textAnchor="middle"
                      fontSize="12.5"
                      fill="var(--muted)"
                      style={{ pointerEvents: "none" }}
                    >
                      {t.label}
                    </text>
                  </g>
                );
              }

              const p = paperById.get(n.refId)!;
              const accepted = p.status === "accepted";
              const on = focusId === n.id;
              const dim = neighbours && !neighbours.has(n.id);
              return (
                <g
                  key={n.id}
                  tabIndex={0}
                  role="button"
                  aria-label={`Paper: ${p.title} (${statusMeta[p.status].label}). ${on ? "Pinned." : "Press Enter to pin."}`}
                  aria-pressed={pinned === n.id}
                  onMouseEnter={() => setHover(n.id)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(n.id)}
                  onBlur={() => setHover(null)}
                  onClick={() => togglePin(n.id)}
                  onKeyDown={(e) => onNodeKey(e, n.id)}
                  className="cursor-pointer outline-none transition-opacity duration-200"
                  style={{ opacity: dim ? 0.2 : 1 }}
                >
                  <title>{p.title}</title>
                  {on && <circle cx={n.x} cy={n.y} r={PAPER_R + 10} fill="url(#rg-paper-on)" />}
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={PAPER_R}
                    fill={accepted ? "var(--accent)" : "var(--surface)"}
                    stroke={accepted ? "var(--accent)" : "var(--muted)"}
                    strokeWidth={accepted ? 1.5 : 1.6}
                    strokeDasharray={accepted ? undefined : "3 2.5"}
                    className="transition-all duration-200"
                  />
                  {on && (
                    <text x={n.x} y={n.y + PAPER_R + 18} textAnchor="middle" fontSize="12.5" fill="var(--fg)" style={{ pointerEvents: "none" }}>
                      {p.title.length > 44 ? `${p.title.slice(0, 42)}…` : p.title}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 px-5 pb-5 font-mono text-[0.65rem] text-faint">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden /> Accepted / published
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full border border-dashed border-muted bg-surface" aria-hidden /> Under review / submitted
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full border border-line-strong bg-accent/10" aria-hidden /> Theme
            </span>
          </div>
        </div>

        {/* Detail panel */}
        <aside className="flex flex-col p-5 sm:p-6" aria-live="polite">
          {selectedTheme && (
            <>
              <p className="eyebrow mb-2">Theme</p>
              <h3 className="text-xl font-semibold tracking-tight">{selectedTheme.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{selectedTheme.blurb}</p>
              <p className="mt-5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-faint">{selectedThemePapers.length} linked paper{selectedThemePapers.length === 1 ? "" : "s"}</p>
              <ul className="mt-2 space-y-1.5">
                {selectedThemePapers.map((p) => (
                  <li key={p.id}>
                    <button
                      onClick={() => openInPublications(p.id)}
                      className="flex w-full items-start gap-2.5 rounded-lg border border-line px-3 py-2 text-left text-xs leading-snug text-muted transition-colors hover:border-accent/50 hover:text-fg"
                    >
                      <span className={cn("mt-1 h-1.5 w-1.5 shrink-0 rounded-full", p.status === "accepted" ? "bg-accent" : "bg-muted")} aria-hidden />
                      <span className="min-w-0 flex-1">{p.title}</span>
                      <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-faint" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}

          {selectedPaper && (
            <>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.65rem] font-medium uppercase tracking-wider",
                    selectedPaper.status === "accepted" ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-300" : "border-line-strong bg-fg/5 text-muted"
                  )}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
                  {statusMeta[selectedPaper.status].label}
                </span>
                {selectedPaper.year && <span className="font-mono text-xs text-faint">{selectedPaper.year}</span>}
              </div>
              <h3 className="text-lg font-medium leading-snug">{selectedPaper.title}</h3>
              <p className="mt-2 text-xs text-muted">{selectedPaper.authors.join(", ")}</p>
              <p className="mt-1 text-xs italic text-faint">{selectedPaper.venue}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{selectedPaper.abstract}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                <button
                  onClick={() => openInPublications(selectedPaper.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  Show in publications <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </button>
                {selectedPaper.pdf && (
                  <a href={selectedPaper.pdf} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:border-accent hover:text-accent">
                    PDF
                  </a>
                )}
                {selectedPaper.doi && (
                  <a href={selectedPaper.doi} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:border-accent hover:text-accent">
                    <Link2 className="h-3.5 w-3.5" aria-hidden /> DOI
                  </a>
                )}
              </div>
            </>
          )}

          {!selectedTheme && !selectedPaper && (
            <>
              <p className="eyebrow mb-2">Research map</p>
              <h3 className="text-xl font-semibold tracking-tight">How my work connects.</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Each dot is a paper. Each large circle is a theme I work on. Lines show which papers belong to which themes. Hover a node to trace its links and click it to pin it here.
              </p>
              <div className="mt-5">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-faint">Themes</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {THEMES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setPinned(`t:${t.id}`)}
                      className="rounded-full border border-line px-3 py-1 text-xs text-muted transition-colors hover:border-accent/50 hover:text-fg"
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
              <p className="mt-auto pt-6 font-mono text-[0.65rem] text-faint">
                Tip: press <span className="kbd">⌘K</span> to search papers, projects and sections.
              </p>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
