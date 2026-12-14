import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

interface TextLinkProps {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
  showExternalIcon?: boolean;
}

export function TextLink({
  href,
  children,
  external = false,
  className = "",
  showExternalIcon = true,
}: TextLinkProps) {
  const baseClasses =
    "inline-flex items-center gap-1 text-[var(--color-text-primary)] underline decoration-[var(--color-brand-accent)]/40 underline-offset-4 transition-colors duration-150 hover:text-[var(--color-brand-accent)] hover:decoration-[var(--color-brand-accent)]";

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClasses} ${className}`}
      >
        <span>{children}</span>
        {showExternalIcon ? (
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--color-brand-accent)]" aria-hidden="true" />
        ) : null}
      </a>
    );
  }

  return (
    <Link href={href} className={`${baseClasses} ${className}`}>
      {children}
    </Link>
  );
}
