"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, Plus } from "lucide-react";

interface ExpandablePanelProps {
  id: string;
  isOpen: boolean;
  onToggle: () => void;
  header: ReactNode;
  children: ReactNode;
  expandLabel?: string;
  collapseLabel?: string;
  className?: string;
}

export function ExpandablePanel({
  id,
  isOpen,
  onToggle,
  header,
  children,
  expandLabel = "Details",
  collapseLabel = "Close",
  className = "border-b border-[var(--color-border)] first:border-t",
}: ExpandablePanelProps) {
  const prefersReducedMotion = useReducedMotion();
  const triggerId = `${id}-trigger`;
  const panelId = `${id}-panel`;

  return (
    <div className={className}>
      <button
        type="button"
        id={triggerId}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className={`group flex min-h-[48px] w-full cursor-pointer items-start justify-between gap-4 px-3 py-5 text-left transition-colors duration-150 sm:px-5 sm:py-6 ${
          isOpen
            ? "bg-[var(--color-surface-interactive-subtle)]"
            : "bg-[var(--color-bg)] hover:bg-[var(--color-surface-interactive-subtle)]"
        }`}
      >
        <div className="min-w-0 flex-1">{header}</div>

        <span
          className="mt-0.5 inline-flex min-h-[34px] shrink-0 items-center gap-1.5 border border-[var(--color-border-accent)] bg-[var(--color-bg)] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--color-brand-accent)] transition-colors duration-150 group-hover:bg-[var(--color-surface-interactive)]"
          aria-hidden="true"
        >
          {isOpen ? (
            <>
              <Minus className="h-3.5 w-3.5" />
              <span>{collapseLabel}</span>
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" />
              <span>{expandLabel}</span>
            </>
          )}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={triggerId}
            initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { height: "auto", opacity: 1 }
            }
            exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
            }
            className="overflow-hidden"
          >
            <div className="border-t border-[var(--color-border-accent)] border-l-2 border-l-[var(--color-brand-accent)] bg-[var(--color-surface-interactive)] px-4 py-6 sm:px-7 sm:py-7">
              {children}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
