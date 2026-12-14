import { ArrowUp } from "lucide-react";
import { profileData } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg)]">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-3 px-5 py-8 text-xs text-[var(--color-text-secondary)] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="font-medium text-[var(--color-text-primary)]">
            {profileData.name}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em]">
            {profileData.role} · {profileData.location}
          </span>
        </div>

        <a
          href="#top"
          className="inline-flex w-fit items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--color-brand-accent)] hover:underline"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
