"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, Search, X } from "lucide-react";
import { navItems, site } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";
import { Logo } from "./Logo";
import { CommandPalette } from "./CommandPalette";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.2 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      if (window.scrollY < 240) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = navItems.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const goTo = (id: string) => {
    document.body.style.overflow = "";
    setOpen(false);
    // wait for the menu to unmount and the body scroll-lock to release before scrolling
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    }, 120);
  };

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-colors duration-300", scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-md" : "border-b border-transparent")}>
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-px origin-left bg-accent" aria-hidden />
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Primary">
        <a href="#top" className="flex items-center gap-2.5 text-sm font-medium text-fg" aria-label={`${site.name} — home`}>
          <Logo className="h-6 w-6" />
          <span>{site.name}</span>
        </a>
        <ul className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                aria-current={active === n.id ? "true" : undefined}
                className={cn(
                  "rounded-md px-2.5 py-1.5 text-[0.82rem] transition-colors",
                  active === n.id ? "bg-fg/[0.07] text-fg" : "text-muted hover:text-fg"
                )}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button
            onClick={() => window.dispatchEvent(new Event("open-command"))}
            aria-label="Search this site (Control K)"
            className="hidden h-9 items-center gap-2 rounded-lg border border-line px-3 text-xs text-muted transition-colors hover:border-line-strong hover:text-fg sm:inline-flex"
          >
            <Search className="h-3.5 w-3.5" aria-hidden /> Search <span className="kbd">⌘K</span>
          </button>
          <button
            onClick={() => window.dispatchEvent(new Event("open-command"))}
            aria-label="Search this site (Control K)"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-line-strong hover:text-fg sm:hidden"
          >
            <Search className="h-4 w-4" aria-hidden />
          </button>
          <ThemeToggle />
          <button
            className="grid h-9 w-9 place-items-center rounded-lg border border-line text-muted hover:text-fg lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-line lg:hidden"
          >
            <ul className="container-x grid gap-1 py-4">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={(e) => { e.preventDefault(); goTo(n.id); }} className={cn("block rounded-lg px-3 py-3 text-base", active === n.id ? "bg-fg/5 text-fg" : "text-muted")}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
      <CommandPalette />
    </header>
  );
}
