"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Copy, Download, FileText, Layers, Link2, Mail, Moon, Search, Sun } from "lucide-react";
import { navItems, site } from "@/content/site";
import { publications } from "@/content/publications";
import { projects } from "@/content/projects";
import { cn } from "@/lib/utils";

type PaletteItem = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: ReactNode;
  run: () => void;
  keywords?: string;
};

const ic = "h-3.5 w-3.5";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQ("");
    setIdx(0);
  }, []);

  const scrollTo = useCallback(
    (id: string) => {
      close();
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", `#${id}`);
      }, 70);
    },
    [close]
  );

  const openPaper = useCallback(
    (id: string) => {
      close();
      window.setTimeout(() => {
        document.getElementById("publications")?.scrollIntoView({ behavior: "smooth", block: "start" });
        window.dispatchEvent(new CustomEvent("open-pub", { detail: id }));
      }, 70);
    },
    [close]
  );

  const openProject = useCallback(
    (id: string) => {
      close();
      window.dispatchEvent(new CustomEvent("open-project", { detail: id }));
    },
    [close]
  );

  const items = useMemo<PaletteItem[]>(() => {
    const goItems: PaletteItem[] = navItems.map((n) => ({
      id: `go-${n.id}`,
      group: "Go to section",
      label: n.label,
      icon: <ArrowRight className={ic} aria-hidden />,
      run: () => scrollTo(n.id),
      keywords: "section jump navigate scroll",
    }));

    const paperItems: PaletteItem[] = publications.map((p) => ({
      id: `pub-${p.id}`,
      group: "Papers",
      label: p.title,
      hint: [p.venue, p.year, p.status.replace("-", " ")].filter(Boolean).join(" · "),
      icon: <FileText className={ic} aria-hidden />,
      run: () => openPaper(p.id),
      keywords: `${p.authors.join(" ")} ${p.areas.join(" ")}`,
    }));

    const projectItems: PaletteItem[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: "Projects",
      label: p.title,
      hint: p.short,
      icon: <Layers className={ic} aria-hidden />,
      run: () => openProject(p.id),
      keywords: p.tagline,
    }));

    const open = (url: string) => {
      close();
      window.open(url, "_blank", "noopener,noreferrer");
    };

    const actionItems: PaletteItem[] = [
      {
        id: "act-cv",
        group: "Actions",
        label: "Download CV",
        hint: site.cvFileName,
        icon: <Download className={ic} aria-hidden />,
        run: () => {
          close();
          const a = document.createElement("a");
          a.href = site.cvPath;
          a.download = site.cvFileName;
          document.body.appendChild(a);
          a.click();
          a.remove();
        },
        keywords: "resume pdf curriculum",
      },
      {
        id: "act-email",
        group: "Actions",
        label: "Send email",
        hint: site.email,
        icon: <Mail className={ic} aria-hidden />,
        run: () => {
          close();
          window.location.href = `mailto:${site.email}`;
        },
        keywords: "contact mail write",
      },
      {
        id: "act-copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: site.email,
        icon: <Copy className={ic} aria-hidden />,
        run: () => {
          close();
          void navigator.clipboard?.writeText(site.email).catch(() => {});
        },
        keywords: "contact mail clipboard",
      },
      {
        id: "act-theme",
        group: "Actions",
        label: "Switch theme",
        hint: "Light / dark",
        icon: (
          <span className="flex items-center gap-1">
            <Sun className="h-3 w-3" aria-hidden />
            <Moon className="h-3 w-3" aria-hidden />
          </span>
        ),
        run: () => {
          close();
          document.querySelector<HTMLButtonElement>("[data-theme-toggle]")?.click();
        },
        keywords: "dark light mode appearance",
      },
      ...(site.links.googleScholar
        ? [
            {
              id: "act-scholar",
              group: "Actions",
              label: "Open Google Scholar",
              icon: <Link2 className={ic} aria-hidden />,
              run: () => open(site.links.googleScholar!),
              keywords: "citations profile external",
            },
          ]
        : []),
      ...(site.links.github
        ? [
            {
              id: "act-github",
              group: "Actions",
              label: "Open GitHub",
              icon: <Link2 className={ic} aria-hidden />,
              run: () => open(site.links.github!),
              keywords: "code repositories external",
            },
          ]
        : []),
      ...(site.links.linkedin
        ? [
            {
              id: "act-linkedin",
              group: "Actions",
              label: "Open LinkedIn",
              icon: <Link2 className={ic} aria-hidden />,
              run: () => open(site.links.linkedin!),
              keywords: "profile external",
            },
          ]
        : []),
      {
        id: "act-top",
        group: "Actions",
        label: "Back to top",
        icon: <ArrowRight className={`${ic} -rotate-90`} aria-hidden />,
        run: () => scrollTo("top"),
        keywords: "home start",
      },
    ];

    return [...goItems, ...paperItems, ...projectItems, ...actionItems];
  }, [openPaper, openProject, scrollTo, close]);

  const results = useMemo(() => {
    const tokens = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return items;
    return items.filter((it) => {
      const hay = `${it.label} ${it.hint ?? ""} ${it.group} ${it.keywords ?? ""}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
  }, [items, q]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen((was) => {
          if (was) {
            setQ("");
            setIdx(0);
          }
          return false;
        });
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command", onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    setQ("");
    setIdx(0);
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setIdx(0);
  }, [q]);

  useEffect(() => {
    if (!open) return;
    document.getElementById(`cmd-item-${idx}`)?.scrollIntoView({ block: "nearest" });
  }, [idx, open]);

  const onDialogKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const n = results.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (n) setIdx((i) => (i + 1) % n);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (n) setIdx((i) => (i - 1 + n) % n);
    } else if (e.key === "Enter") {
      e.preventDefault();
      results[Math.min(idx, n - 1)]?.run();
    } else if (e.key === "Tab") {
      e.preventDefault();
      inputRef.current?.focus();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[11svh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <button aria-label="Close search" onClick={close} tabIndex={-1} className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-sm" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search this site"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={onDialogKey}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-elev shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className="h-4 w-4 shrink-0 text-faint" aria-hidden />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search papers, projects, sections, actions…"
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls="cmd-list"
                aria-activedescendant={results.length ? `cmd-item-${Math.min(idx, results.length - 1)}` : undefined}
                aria-label="Search this site"
                autoComplete="off"
                spellCheck={false}
                className="h-14 w-full bg-transparent text-sm text-fg placeholder:text-faint focus:outline-none"
              />
              <button onClick={close} className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[0.65rem] text-faint hover:text-fg" aria-label="Close search">
                esc
              </button>
            </div>

            <div ref={listRef} id="cmd-list" role="listbox" aria-label="Search results" className="max-h-[56svh] overflow-y-auto p-2">
              {results.length === 0 && (
                <p className="px-3 py-10 text-center text-sm text-muted">
                  No results for <span className="text-fg">“{q.trim()}”</span>. Try a paper name, a theme or “CV”.
                </p>
              )}
              {results.map((it, i) => {
                const prev = i > 0 ? results[i - 1] : null;
                const active = i === Math.min(idx, results.length - 1);
                return (
                  <div key={it.id}>
                    {(!prev || prev.group !== it.group) && (
                      <div className="px-3 pb-1 pt-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-faint">{it.group}</div>
                    )}
                    <button
                      id={`cmd-item-${i}`}
                      role="option"
                      aria-selected={active}
                      onMouseMove={() => setIdx(i)}
                      onClick={it.run}
                      tabIndex={-1}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                        active ? "bg-fg/[0.07] text-fg" : "text-muted"
                      )}
                    >
                      <span className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-lg border", active ? "border-accent/50 text-accent" : "border-line text-faint")}>
                        {it.icon}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate">{it.label}</span>
                        {it.hint && <span className="mt-0.5 block truncate text-xs text-faint">{it.hint}</span>}
                      </span>
                      {active && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5 font-mono text-[0.65rem] text-faint">
              <span>↑↓ navigate · ↵ open · esc close</span>
              <span className="hidden sm:inline">{results.length} result{results.length === 1 ? "" : "s"}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
