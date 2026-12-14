import type { ReactNode } from "react";

interface MetadataProps {
  children: ReactNode;
  accent?: boolean;
  className?: string;
}

export function Metadata({
  children,
  accent = false,
  className = "",
}: MetadataProps) {
  return (
    <span
      className={`font-mono text-[11px] sm:text-xs uppercase tracking-[0.09em] ${
        accent
          ? "text-[var(--color-brand-accent)]"
          : "text-[var(--color-text-secondary)]"
      } ${className}`}
    >
      {children}
    </span>
  );
}
