import { ArrowUp, Download } from "lucide-react";
import { navItems, site } from "@/content/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg-elev">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <a href="#top" className="flex items-center gap-2.5 font-medium"><Logo className="h-7 w-7" />{site.fullName}</a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{site.description}</p>
          <a href={site.cvPath} download={site.cvFileName} className="mt-5 inline-flex items-center gap-2 text-sm text-accent hover:underline"><Download className="h-4 w-4" aria-hidden />Download CV</a>
        </div>
        <nav aria-label="Footer">
          <h2 className="eyebrow mb-4">Sections</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted">
            {navItems.map((n) => <li key={n.id}><a href={`#${n.id}`} className="hover:text-fg">{n.label}</a></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="eyebrow mb-4">Elsewhere</h2>
          <ul className="space-y-2 text-sm text-muted">
            {site.links.googleScholar && <li><a className="hover:text-fg" href={site.links.googleScholar} target="_blank" rel="noopener noreferrer">Google Scholar</a></li>}
            {site.links.github && <li><a className="hover:text-fg" href={site.links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>}
            {site.links.linkedin && <li><a className="hover:text-fg" href={site.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>}
            {site.email && <li><a className="hover:text-fg" href={`mailto:${site.email}`}>{site.email}</a></li>}
            {!site.email && !site.links.github && !site.links.linkedin && !site.links.googleScholar && site.showPlaceholders && <li className="text-faint">Links to be added in src/content/site.ts</li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-faint sm:flex-row">
          <p>© {new Date().getFullYear()} {site.fullName}. Built with Next.js and Tailwind CSS.</p>
          <a href="#top" className="inline-flex items-center gap-1.5 hover:text-fg"><ArrowUp className="h-3.5 w-3.5" aria-hidden />Back to top</a>
        </div>
      </div>
    </footer>
  );
}
