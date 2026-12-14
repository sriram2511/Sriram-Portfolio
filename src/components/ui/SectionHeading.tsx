import type { ReactNode } from "react";
import { Metadata } from "./Metadata";

interface SectionHeadingProps {
  id: string;
  index: string;
  label: string;
  title: string;
  description?: string;
  children: ReactNode;
}

export function SectionHeading({
  id,
  index,
  label,
  title,
  description,
  children,
}: SectionHeadingProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="border-t border-[var(--color-border)] py-14 sm:py-20"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[220px_1fr] lg:gap-12">
        <div className="lg:pt-1">
          <Metadata accent className="block font-medium">
            {index} / {label}
          </Metadata>
          {description ? (
            <p className="mt-2.5 max-w-[26ch] text-xs leading-relaxed text-[var(--color-text-secondary)]">
              {description}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <h2
            id={`${id}-heading`}
            className="text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-3xl"
          >
            {title}
          </h2>
          <div className="mt-6 sm:mt-8">{children}</div>
        </div>
      </div>
    </section>
  );
}
