"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";
import { ExpandablePanel } from "./ExpandablePanel";
import { Metadata } from "@/components/ui/Metadata";

interface ProjectAccordionProps {
  projects: ProjectItem[];
}

function ProjectHierarchyDetails({ project }: { project: ProjectItem }) {
  const details = project.summaryDetails;

  return (
    <div className="space-y-6">
      {project.confidentialityNote ? (
        <p className="border-b border-[var(--color-border-accent)] pb-3 font-mono text-[11px] leading-relaxed text-[var(--color-text-secondary)]">
          Scope: {project.confidentialityNote}
        </p>
      ) : null}

      <div>
        <Metadata accent className="block font-medium">
          01 · Problem
        </Metadata>
        <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[var(--color-text-primary)]">
          {details.problem}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <Metadata accent className="block font-medium">
            02 · Approach
          </Metadata>
          <ul className="mt-2.5 space-y-2.5">
            {details.approach.map((step) => (
              <li
                key={step}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-text-primary)]"
              >
                <span
                  className="mt-2 h-1 w-1 shrink-0 bg-[var(--color-brand-accent)]"
                  aria-hidden="true"
                />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Metadata accent className="block font-medium">
            03 · Engineering Decisions
          </Metadata>
          <ul className="mt-2.5 space-y-2.5">
            {details.engineeringDecisions.map((decision) => (
              <li
                key={decision}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-text-primary)]"
              >
                <span
                  className="mt-2 h-1 w-1 shrink-0 bg-[var(--color-brand-accent)]"
                  aria-hidden="true"
                />
                <span>{decision}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {details.results && details.results.length > 0 ? (
        <div className="border-t border-[var(--color-border-accent)] pt-4">
          <Metadata accent className="block font-medium">
            04 · Outcomes
          </Metadata>
          <ul className="mt-2 space-y-1.5">
            {details.results.map((result) => (
              <li
                key={result}
                className="text-sm leading-relaxed text-[var(--color-text-primary)]"
              >
                {result}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="border-t border-[var(--color-border-accent)] pt-4">
        <Metadata className="block">Technologies</Metadata>
        <p className="mt-1.5 font-mono text-xs leading-relaxed text-[var(--color-text-primary)]">
          {details.technologies.join(" · ")}
        </p>
      </div>

      {project.hasCaseStudyPage ? (
        <div className="border-t border-[var(--color-border-accent)] pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--color-brand-accent)] bg-[var(--color-brand-accent)] px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:bg-[var(--color-brand-accent-hover)]"
          >
            <span>Open Full Technical Case Study</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      ) : null}
    </div>
  );
}

export function ProjectAccordion({ projects }: ProjectAccordionProps) {
  const featuredProject = projects.find((project) => project.status === "featured");
  const secondaryProjects = projects.filter(
    (project) => project.status !== "featured"
  );

  const [openSlugs, setOpenSlugs] = useState<string[]>(
    featuredProject ? [featuredProject.slug] : []
  );

  const toggleProject = (slug: string) => {
    setOpenSlugs((prev) =>
      prev.includes(slug)
        ? prev.filter((item) => item !== slug)
        : [...prev, slug]
    );
  };

  return (
    <div className="space-y-10">
      {featuredProject ? (
        <div className="border border-[var(--color-border-accent)] bg-[var(--color-bg)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] bg-[var(--color-surface-interactive-subtle)] px-4 py-3 sm:px-6">
            <Metadata accent className="font-medium">
              Featured System · {featuredProject.index}
            </Metadata>
            {featuredProject.hasCaseStudyPage ? (
              <Link
                href={`/projects/${featuredProject.slug}`}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--color-brand-accent)] underline decoration-[var(--color-brand-accent)]/40 underline-offset-4 hover:decoration-[var(--color-brand-accent)]"
              >
                <span>Dedicated Case Study</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            ) : null}
          </div>

          <ExpandablePanel
            id={`project-${featuredProject.slug}`}
            isOpen={openSlugs.includes(featuredProject.slug)}
            onToggle={() => toggleProject(featuredProject.slug)}
            expandLabel="Technical Brief"
            collapseLabel="Close"
            className="border-0"
            header={
              <div className="space-y-2.5">
                <span className="block font-mono text-[11px] text-[var(--color-text-secondary)]">
                  {featuredProject.category}
                </span>

                <h3 className="text-xl font-semibold text-[var(--color-text-primary)] sm:text-2xl">
                  {featuredProject.title}
                </h3>

                <p className="max-w-[64ch] text-sm leading-relaxed text-[var(--color-text-primary)] sm:text-base">
                  {featuredProject.shortDescription}
                </p>

                <p className="pt-1 font-mono text-[11px] leading-relaxed text-[var(--color-brand-accent)]">
                  {featuredProject.tags.join("  /  ")}
                </p>
              </div>
            }
          >
            <ProjectHierarchyDetails project={featuredProject} />
          </ExpandablePanel>
        </div>
      ) : null}

      <div>
        <div className="mb-3 flex items-baseline justify-between">
          <Metadata accent className="font-medium">
            Additional Systems & Experiments
          </Metadata>
          <span className="font-mono text-[11px] text-[var(--color-text-secondary)]">
            02 — 04
          </span>
        </div>

        <div>
          {secondaryProjects.map((project) => {
            const isOpen = openSlugs.includes(project.slug);

            return (
              <ExpandablePanel
                key={project.slug}
                id={`project-${project.slug}`}
                isOpen={isOpen}
                onToggle={() => toggleProject(project.slug)}
                expandLabel="Summary"
                collapseLabel="Close"
                header={
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <Metadata accent className="font-medium">
                        {project.index}
                      </Metadata>
                      <span className="font-mono text-[11px] text-[var(--color-text-secondary)]">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                      {project.title}
                    </h3>

                    <p className="max-w-[64ch] text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {project.shortDescription}
                    </p>
                  </div>
                }
              >
                <ProjectHierarchyDetails project={project} />
              </ExpandablePanel>
            );
          })}
        </div>
      </div>
    </div>
  );
}
