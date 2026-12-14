import Link from "next/link";
import { Navigation } from "./Navigation";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-bg)]/95 backdrop-blur-xs">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-[var(--color-surface-interactive)] focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-[var(--color-brand-accent)]"
      >
        Skip to content
      </a>

      <div className="relative mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="flex shrink-0 items-baseline gap-2.5 text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-brand-accent)]"
        >
          <span className="text-sm font-semibold tracking-tight sm:text-base">
            Sriram K
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--color-text-secondary)] lg:inline">
            / AI·ML · DS
          </span>
        </Link>

        <Navigation />
      </div>
    </header>
  );
}
