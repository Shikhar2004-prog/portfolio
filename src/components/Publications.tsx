"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Copy, FileText, Link2, Code2, Search } from "lucide-react";
import { Section, Reveal, StatusBadge, Tag, LinkChip, Todo } from "./ui";
import { publications, pubFilters, statusMeta } from "@/content/publications";
import type { Publication, PubStatus } from "@/content/types";
import { cn } from "@/lib/utils";

const order: Record<PubStatus, number> = { accepted: 0, "major-revision": 1, "under-review": 2, submitted: 3, ongoing: 4 };

const JOURNAL_VENUE = /journal|letters|annals|j\s*i\s*i\s*p|ijidar/i;

export function bibtexFor(p: Publication) {
  const first = (p.authors[0] ?? "dubey").replace(/[^A-Za-z]/g, "").toLowerCase() || "dubey";
  const key = `${first}${p.year ?? ""}${p.id.replace(/[^a-z0-9]/gi, "")}`;
  const authors = p.authors.map((a) => a.replace(/\*/g, "").trim()).join(" and ");
  const isArticle = JOURNAL_VENUE.test(p.venue);
  const doi = p.doi.replace(/^https?:\/\/doi\.org\//i, "");
  const rows = [
    `@${isArticle ? "article" : "inproceedings"}{${key},`,
    `  title = {${p.title}},`,
    `  author = {${authors}},`,
    `  ${isArticle ? "journal" : "booktitle"} = {${p.venue}},`,
    `  year = {${p.year ?? ""}},`,
    doi ? `  doi = {${doi}},` : null,
    doi ? `  url = {https://doi.org/${doi}},` : p.pdf ? `  url = {${p.pdf}},` : null,
    `}`,
  ].filter(Boolean);
  return rows.join("\n");
}

function PubCard({ p, open, onToggle }: { p: Publication; open: boolean; onToggle: () => void }) {
  const [copied, setCopied] = useState(false);

  const copyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(bibtexFor(p));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: do nothing */
    }
  };

  return (
    <article id={`pubcard-${p.id}`} className={cn("card scroll-mt-24 transition-shadow", open && "border-line-strong")}>
      <button onClick={onToggle} aria-expanded={open} aria-controls={`pub-${p.id}`} className="flex w-full items-start gap-4 p-5 text-left sm:p-6">
        <div className="min-w-0 flex-1">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <StatusBadge status={p.status} />
            {p.year && <span className="font-mono text-xs text-faint">{p.year}</span>}
            {p.featured && <span className="font-mono text-[0.65rem] uppercase tracking-wider text-accent">Featured</span>}
          </div>
          <h3 className="text-[1.02rem] font-medium leading-snug text-fg sm:text-lg">{p.title}</h3>
          <p className="mt-2 text-sm text-muted">
            {p.authors.map((a, i) => (
              <span key={a}>{i > 0 && ", "}<span className={a.startsWith("Shikhar") ? "text-fg" : ""}>{a}</span></span>
            ))}
            {p.authorsIncomplete && <span className="ml-1"><Todo>+ co-authors to be added</Todo></span>}
          </p>
          <p className="mt-1 text-sm text-faint">
            {p.venue ? <span className="italic">{p.venue}</span> : <Todo>Venue to be added</Todo>}
            {p.note && <span> · {p.note}</span>}
          </p>
        </div>
        <ChevronDown className={cn("mt-1 h-5 w-5 shrink-0 text-faint transition-transform", open && "rotate-180")} aria-hidden />
      </button>
      {(p.pdf || p.doi || p.code) && (
        <div className="flex flex-wrap gap-2 px-5 pb-5 sm:px-6">
          {p.pdf && <LinkChip href={p.pdf} label="Paper" icon={<FileText className="h-3.5 w-3.5" aria-hidden />}>Paper</LinkChip>}
          {p.doi && <LinkChip href={p.doi} label="DOI" icon={<Link2 className="h-3.5 w-3.5" aria-hidden />}>DOI</LinkChip>}
          {p.code && <LinkChip href={p.code} label="Code" icon={<Code2 className="h-3.5 w-3.5" aria-hidden />}>Code</LinkChip>}
        </div>
      )}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id={`pub-${p.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
            <div className="border-t border-line px-5 pb-6 pt-5 sm:px-6">
              <p className="text-sm leading-relaxed text-muted">{p.abstract}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">{p.areas.map((a) => <Tag key={a}>{a}</Tag>)}</div>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.projectId && <LinkChip href={`#project-${p.projectId}`} external={false} label="Project">Project overview</LinkChip>}
                <button
                  onClick={copyBibtex}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:border-accent hover:text-accent"
                  aria-label={copied ? "BibTeX copied" : `Copy BibTeX citation for ${p.title}`}
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-accent" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
                  {copied ? "BibTeX copied" : "Cite (BibTeX)"}
                </button>
              </div>
              <p className="mt-4 text-xs text-faint">{statusMeta[p.status].description}.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

export function Publications() {
  const [filter, setFilter] = useState<(typeof pubFilters)[number]>("All Publications");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>("locus");

  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (!id || !publications.some((p) => p.id === id)) return;
      setFilter("All Publications");
      setQuery("");
      setOpenId(id);
      window.setTimeout(() => document.getElementById(`pubcard-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 380);
    };
    window.addEventListener("open-pub", onOpen);
    return () => window.removeEventListener("open-pub", onOpen);
  }, []);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications
      .filter((p) => filter === "All Publications" || p.areas.includes(filter))
      .filter((p) => !q || (p.title + p.venue + p.abstract + p.authors.join(" ")).toLowerCase().includes(q))
      .sort((a, b) => order[a.status] - order[b.status] || Number(!!b.featured) - Number(!!a.featured) || (b.year ?? 0) - (a.year ?? 0));
  }, [filter, query]);

  const count = (f: string) => f === "All Publications" ? publications.length : publications.filter((p) => p.areas.includes(f as never)).length;

  return (
    <Section id="publications" eyebrow="03 — Publications" title="Publications & manuscripts"
      intro="Every entry shows its true status — accepted, in revision, submitted or ongoing. Nothing here is listed as published unless it has been accepted.">
      <Reveal className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter publications by research area" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {pubFilters.map((f) => (
            <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={cn("shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                filter === f ? "border-fg bg-fg text-bg" : "border-line text-muted hover:border-line-strong hover:text-fg")}>
              {f} <span className={cn("ml-1 font-mono", filter === f ? "opacity-60" : "text-faint")}>{count(f)}</span>
            </button>
          ))}
        </div>
        <label className="relative block lg:w-64">
          <span className="sr-only">Search publications</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" aria-hidden />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search title, venue…" type="search"
            className="h-10 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm text-fg placeholder:text-faint focus:border-accent focus:outline-none" />
        </label>
      </Reveal>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-faint">
        <p role="status" aria-live="polite">Showing {list.length} of {publications.length} entries</p>
        <p className="hidden sm:block">Open a card for the abstract and a BibTeX citation.</p>
      </div>
      <ul className="space-y-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p) => (
            <motion.li key={p.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <PubCard p={p} open={openId === p.id} onToggle={() => setOpenId(openId === p.id ? null : p.id)} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {list.length === 0 && <p className="card p-8 text-center text-sm text-muted">No publications match this filter.</p>}
    </Section>
  );
}
