export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
      <rect width="32" height="32" rx="8" fill="var(--surface-2)" stroke="var(--border-strong)" />
      <path d="M10 22 16 10l6 12M12.4 17.5h7.2" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="10" r="2" fill="var(--accent-2)" />
      <circle cx="10" cy="22" r="1.6" fill="var(--fg)" />
      <circle cx="22" cy="22" r="1.6" fill="var(--fg)" />
    </svg>
  );
}
