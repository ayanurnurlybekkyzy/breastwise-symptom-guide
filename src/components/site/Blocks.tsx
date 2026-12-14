import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { langSearch, useLang, useT } from "@/i18n";
import { SOURCES, type SourceId } from "@/lib/assessment/sources";
import { cn } from "@/lib/utils";

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="bg-hero border-b border-border/60">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl leading-[1.05] text-foreground sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
      </div>
    </section>
  );
}

export function Section({
  id,
  number,
  title,
  children,
  className,
}: {
  id?: string;
  number?: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 border-b border-border/60 py-14 sm:py-20", className)}>
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <div>
          {number && <p className="font-display text-2xl text-rose">{number}</p>}
          <h2 className="mt-1 text-3xl leading-tight text-foreground sm:text-4xl">{title}</h2>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export function StartButton({ inverted = false }: { inverted?: boolean }) {
  const t = useT();
  const lang = useLang();
  return (
    <Link
      to="/assessment"
      search={langSearch(lang)}
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-medium transition-transform hover:-translate-y-0.5",
        inverted ? "bg-background text-primary" : "bg-deep text-primary-foreground shadow-soft",
      )}
    >
      {t.common.startAssessment}
      <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  );
}

export function SourceList({ ids }: { ids: readonly SourceId[] }) {
  const t = useT();
  return (
    <ul className="divide-y divide-border rounded-2xl border border-border">
      {ids.map((id) => {
        const source = SOURCES[id];
        return (
          <li key={id}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              lang="en"
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-muted"
            >
              <span className="min-w-0">
                <span className="block text-xs font-medium uppercase tracking-wider text-primary">
                  {source.publisher}
                </span>
                <span className="block text-foreground">{source.title}</span>
              </span>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <span className="sr-only">({t.common.opensNew})</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** Abstract scan motif for the home hero. */
export function HeroArt() {
  return (
    <svg viewBox="0 0 480 480" className="h-auto w-full" aria-hidden="true">
      <defs>
        <radialGradient id="bg-glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="var(--rose)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--rose)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bg-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--primary)" />
          <stop offset="100%" stopColor="var(--primary-deep)" />
        </linearGradient>
      </defs>
      <circle cx="240" cy="240" r="230" fill="url(#bg-glow)" />
      {[220, 180, 140, 100].map((r) => (
        <circle key={r} cx="240" cy="240" r={r} fill="none" stroke="var(--primary)" strokeOpacity={0.14} />
      ))}
      <ellipse cx="240" cy="240" rx="220" ry="84" fill="none" stroke="var(--primary)" strokeOpacity="0.28" transform="rotate(-28 240 240)" />
      <ellipse cx="240" cy="240" rx="220" ry="84" fill="none" stroke="var(--rose)" strokeWidth="1.5" transform="rotate(32 240 240)" />
      <path d="M240 140a100 100 0 0 1 0 200 58 100 0 0 0 0-200z" fill="var(--rose)" fillOpacity="0.75" />
      <circle cx="240" cy="240" r="100" fill="none" stroke="url(#bg-core)" strokeWidth="2" />
      <circle cx="240" cy="240" r="16" fill="url(#bg-core)" />
      <circle cx="240" cy="240" r="34" fill="none" stroke="var(--primary)" strokeOpacity="0.5" strokeDasharray="2 7" />
      {[
        [427, 141],
        [64, 322],
        [112, 96],
        [384, 372],
        [240, 20],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" fill="var(--primary)" />
      ))}
      <path d="M20 240h70M390 240h70" stroke="var(--primary)" strokeOpacity="0.35" strokeDasharray="3 6" />
    </svg>
  );
}
