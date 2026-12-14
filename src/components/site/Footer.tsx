import { ShieldAlert } from "lucide-react";

import { useT } from "@/i18n";

import { Logo } from "./Logo";

export function Footer() {
  const t = useT();
  return (
    <footer className="border-t border-border bg-muted">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1fr_1.4fr]">
        <div>
          <Logo />
          <p className="mt-4 text-sm text-muted-foreground">{t.footer.note}</p>
          <p className="mt-1 text-sm text-muted-foreground">{t.footer.rights}</p>
        </div>
        <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-2xl border border-border bg-background p-5">
          <ShieldAlert className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground">{t.common.disclaimerTitle}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.common.disclaimerBody}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
