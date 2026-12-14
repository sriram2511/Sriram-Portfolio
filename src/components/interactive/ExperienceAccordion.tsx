"use client";

import { useState } from "react";
import type { ExperienceGroup } from "@/types/portfolio";
import { ExpandablePanel } from "./ExpandablePanel";
import { Metadata } from "@/components/ui/Metadata";

interface ExperienceAccordionProps {
  groups: ExperienceGroup[];
}

export function ExperienceAccordion({ groups }: ExperienceAccordionProps) {
  const initialId = groups[0]?.roles[0]?.id ?? "";
  const [openIds, setOpenIds] = useState<string[]>(initialId ? [initialId] : []);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-10">
      {groups.map((group) => (
        <div key={group.company} className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--color-border)] pb-3">
            <h3 className="text-base font-semibold text-[var(--color-text-primary)] sm:text-lg">
              {group.company}
            </h3>
            {group.location ? (
              <Metadata>{group.location}</Metadata>
            ) : null}
          </div>

          <div className="relative border-l border-[var(--color-border)] pl-4 sm:pl-6">
            <div className="space-y-0">
              {group.roles.map((item) => {
                const isOpen = openIds.includes(item.id);

                return (
                  <div key={item.id} className="relative">
                    <span
                      className={`absolute -left-[21px] top-7 h-2.5 w-2.5 border sm:-left-[29px] ${
                        item.isCurrent
                          ? "border-[var(--color-brand-accent)] bg-[var(--color-brand-accent)]"
                          : "border-[var(--color-brand-accent)] bg-[var(--color-bg)]"
                      }`}
                      aria-hidden="true"
                    />

                    <ExpandablePanel
                      id={`exp-${item.id}`}
                      isOpen={isOpen}
                      onToggle={() => toggleItem(item.id)}
                      expandLabel="Responsibilities"
                      collapseLabel="Collapse"
                      header={
                        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-[190px_1fr] sm:gap-5">
                          <div className="flex flex-wrap items-center gap-2 sm:block">
                            <span className="font-mono text-xs text-[var(--color-text-secondary)]">
                              {item.period}
                            </span>
                            {item.isCurrent ? (
                              <span className="inline-block font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-brand-accent)] sm:mt-1 sm:block">
                                Current Role
                              </span>
                            ) : null}
                          </div>

                          <div>
                            <h4 className="text-base font-semibold text-[var(--color-text-primary)] sm:text-lg">
                              {item.role}
                            </h4>
                            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                              {item.summary}
                            </p>
                          </div>
                        </div>
                      }
                    >
                      <div className="space-y-6">
                        {item.metrics && item.metrics.length > 0 ? (
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {item.metrics.map((metric) => (
                              <div
                                key={metric.label}
                                className="border border-[var(--color-border-accent)] bg-[var(--color-bg)] px-4 py-3"
                              >
                                <Metadata className="block">{metric.label}</Metadata>
                                <p className="mt-1 font-mono text-sm font-medium text-[var(--color-brand-accent)]">
                                  {metric.value}
                                </p>
                              </div>
                            ))}
                          </div>
                        ) : null}

                        <div>
                          <Metadata accent className="block font-medium">
                            Key Responsibilities & Engineering Work
                          </Metadata>
                          <ul className="mt-3 space-y-2.5">
                            {item.responsibilities.map((entry, idx) => (
                              <li
                                key={`${item.id}-resp-${idx}`}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-text-primary)]"
                              >
                                <span
                                  className="mt-2 h-1 w-1 shrink-0 bg-[var(--color-brand-accent)]"
                                  aria-hidden="true"
                                />
                                <span>{entry}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="border-t border-[var(--color-border-accent)] pt-4">
                          <Metadata className="block">Stack & Services</Metadata>
                          <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--color-text-primary)]">
                            {item.technologies.join(" · ")}
                          </p>
                        </div>
                      </div>
                    </ExpandablePanel>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
