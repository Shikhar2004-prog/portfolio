import { GraduationCap, Mail } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

function GithubIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.38 7.86 10.9.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" /></svg>;
}
function LinkedinIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" /></svg>;
}

export function SocialLinks({ className }: { className?: string }) {
  const items = [
    { label: "Google Scholar", href: site.links.googleScholar, icon: <GraduationCap className="h-4 w-4" aria-hidden />, ext: true },
    { label: "GitHub", href: site.links.github, icon: <GithubIcon className="h-4 w-4" />, ext: true },
    { label: "LinkedIn", href: site.links.linkedin, icon: <LinkedinIcon className="h-4 w-4" />, ext: true },
    { label: "Email", href: site.email ? `mailto:${site.email}` : "", icon: <Mail className="h-4 w-4" aria-hidden />, ext: false },
  ];
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {items.map((i) => {
        const base = "inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-[0.8rem] transition-colors";
        return (
          <li key={i.label}>
            {i.href ? (
              <a href={i.href} {...(i.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={cn(base, "border-line text-muted hover:border-accent hover:text-accent")}>
                {i.icon}{i.label}
              </a>
            ) : site.showPlaceholders ? (
              <span className={cn(base, "placeholder-chip cursor-not-allowed")} title={`${i.label} — to be added in src/content/site.ts`}>
                {i.icon}{i.label}<span className="sr-only"> (not yet available)</span>
              </span>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
