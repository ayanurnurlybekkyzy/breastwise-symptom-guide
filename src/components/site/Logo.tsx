/** Abstract mark: a protective ring, a soft crescent and a focal point. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="27" className="fill-none stroke-primary" strokeWidth="2.5" />
      <path d="M32 9a23 23 0 0 1 0 46 13 23 0 0 0 0-46z" className="fill-rose" />
      <circle cx="32" cy="32" r="16" className="fill-none stroke-primary/40" strokeWidth="1" />
      <circle cx="32" cy="32" r="4.5" className="fill-primary" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="size-8 shrink-0 sm:size-9" />
      <span className="text-xs font-semibold tracking-[0.1em] whitespace-nowrap text-foreground sm:text-[0.95rem] sm:tracking-[0.16em]">
        BREASTGUARD <span className="font-normal text-primary">AI</span>
      </span>
    </span>
  );
}
