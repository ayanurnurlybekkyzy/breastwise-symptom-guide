import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { LANGS, LANG_LABELS, langSearch, useLang, useT } from "@/i18n";
import { cn } from "@/lib/utils";

import { Logo } from "./Logo";

const NAV = [
  { to: "/", key: "home" },
  { to: "/assessment", key: "assessment" },
  { to: "/about", key: "about" },
  { to: "/education", key: "education" },
] as const;

function LanguageSelector() {
  const lang = useLang();
  const t = useT();
  return (
    <nav aria-label={t.nav.language} className="flex rounded-full border border-border bg-background p-0.5">
      {LANGS.map((code) => (
        <Link
          key={code}
          to="."
          search={langSearch(code)}
          resetScroll={false}
          hrefLang={code}
          lang={code}
          aria-label={LANG_LABELS[code].name}
          aria-current={code === lang ? "true" : undefined}
          className={cn(
            "rounded-full px-2.5 py-1 text-xs font-medium tracking-wide transition-colors",
            code === lang
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {LANG_LABELS[code].short}
        </Link>
      ))}
    </nav>
  );
}

export function Header() {
  const t = useT();
  const lang = useLang();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8">
        <Link to="/" search={langSearch(lang)} aria-label="BreastGuard AI" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              search={langSearch(lang)}
              activeOptions={{ exact: true, includeSearch: false }}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground font-medium" }}
            >
              {t.nav[item.key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSelector />
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-full border border-border text-foreground lg:hidden"
            aria-label={t.nav.menu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background px-5 py-3 lg:hidden">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              search={langSearch(lang)}
              activeOptions={{ exact: true, includeSearch: false }}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-base text-muted-foreground"
              activeProps={{ className: "bg-secondary text-foreground font-medium" }}
            >
              {t.nav[item.key]}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
