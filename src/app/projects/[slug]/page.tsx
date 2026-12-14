import type { Metadata as NextMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projectsData } from "@/data/projects";
import { Metadata } from "@/components/ui/Metadata";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

const CASE_STUDY_SECTIONS = [
  { id: "overview", label: "01 Overview" },
  { id: "problem", label: "02 Problem" },
  { id: "architecture", label: "03 Architecture" },
  { id: "technical-approach", label: "04 Technical Approach" },
  { id: "engineering-decisions", label: "05 Engineering Decisions" },
  { id: "challenges", label: "06 Challenges & Solutions" },
  { id: "results", label: "07 Results" },
  { id: "technologies", label: "08 Technologies" },
] as const;

export function generateStaticParams() {
  return projectsData
    .filter((project) => project.hasCaseStudyPage)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<NextMetadata> {
  const { slug } = await params;
  const project = projectsData.find(
    (item) => item.slug === slug && item.hasCaseStudyPage
  );

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      type: "article",
      title: `${project.title} | Sriram K`,
      description: project.shortDescription,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projectsData.find(
    (item) => item.slug === slug && item.hasCaseStudyPage && item.caseStudy
  );

  if (!project || !project.caseStudy) {
    notFound();
  }

  const cs = project.caseStudy;

  return (
    <article className="mx-auto max-w-[1120px] px-5 pb-20 pt-10 sm:px-8 sm:pt-14 lg:px-10">
      <div className="border-b border-[var(--color-border)] pb-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[var(--color-brand-accent)] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
          <Metadata accent className="font-medium">
            {project.index} · Case Study
          </Metadata>
          <Metadata>{project.category}</Metadata>
        </div>

        <h1 className="mt-3 max-w-[24ch] text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl lg:text-5xl">
          {project.title}
        </h1>

        <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
          {project.subtitle}
        </p>

        {project.confidentialityNote ? (
          <div className="mt-6 border-l-2 border-[var(--color-brand-accent)] bg-[var(--color-surface-interactive)] px-4 py-3 text-xs leading-relaxed text-[var(--color-text-primary)]">
            <span className="font-mono font-medium uppercase tracking-[0.06em] text-[var(--color-brand-accent)]">
              Publication Scope:{" "}
            </span>
            {project.confidentialityNote}
          </div>
        ) : null}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[210px_1fr] lg:gap-14">
        <aside
          aria-label="Case study sections"
          className="min-w-0 lg:sticky lg:top-24 lg:self-start"
        >
          <Metadata accent className="block font-medium">
            Contents
          </Metadata>
          <ol className="mt-3 grid grid-cols-1 gap-x-4 gap-y-2 border-y border-[var(--color-border)] py-3 sm:grid-cols-2 lg:grid-cols-1 lg:border-b-0 lg:border-t lg:py-4">
            {CASE_STUDY_SECTIONS.map((sec) => (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className="font-mono text-xs text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-brand-accent)]"
                >
                  {sec.label}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <div className="min-w-0 max-w-[68ch] space-y-12">
          <section id="overview" aria-labelledby="overview-heading">
            <Metadata accent className="block font-medium">
              01 · Overview
            </Metadata>
            <h2
              id="overview-heading"
              className="mt-2 text-2xl font-semibold text-[var(--color-text-primary)]"
            >
              System Overview
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-primary)]">
              {cs.overview}
            </p>
          </section>

          <section
            id="problem"
            aria-labelledby="problem-heading"
            className="border-t border-[var(--color-border)] pt-10"
          >
            <Metadata accent className="block font-medium">
              02 · Problem
            </Metadata>
            <h2
              id="problem-heading"
              className="mt-2 text-2xl font-semibold text-[var(--color-text-primary)]"
            >
              Problem Statement
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-primary)]">
              {cs.problem}
            </p>
          </section>

          <section
            id="architecture"
            aria-labelledby="architecture-heading"
            className="border-t border-[var(--color-border)] pt-10"
          >
            <Metadata accent className="block font-medium">
              03 · Architecture
            </Metadata>
            <h2
              id="architecture-heading"
              className="mt-2 text-2xl font-semibold text-[var(--color-text-primary)]"
            >
              System Architecture
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-primary)]">
              {cs.architectureSummary}
            </p>
            <ArchitectureDiagram
              ingestionPipeline={cs.ingestionPipeline}
              queryPipeline={cs.queryPipeline}
            />
          </section>

          <section
            id="technical-approach"
            aria-labelledby="technical-approach-heading"
            className="border-t border-[var(--color-border)] pt-10"
          >
            <Metadata accent className="block font-medium">
              04 · Technical Approach
            </Metadata>
            <h2
              id="technical-approach-heading"
              className="mt-2 text-2xl font-semibold text-[var(--color-text-primary)]"
            >
              Technical Approach
            </h2>
            <div className="mt-5 space-y-6">
              {cs.technicalApproach.map((item) => (
                <div key={item.heading}>
                  <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
                    {item.heading}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            id="engineering-decisions"
            aria-labelledby="decisions-heading"
            className="border-t border-[var(--color-border)] pt-10"
          >
            <Metadata accent className="block font-medium">
              05 · Engineering Decisions
            </Metadata>
            <h2
              id="decisions-heading"
              className="mt-2 text-2xl font-semibold text-[var(--color-text-primary)]"
            >
              Key Engineering Decisions
            </h2>
            <div className="mt-5 space-y-4">
              {cs.engineeringDecisions.map((item) => (
                <div
                  key={item.decision}
                  className="border-l-2 border-[var(--color-brand-accent)] bg-[var(--color-surface-interactive)] p-4 sm:p-5"
                >
                  <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                    {item.decision}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.rationale}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            id="challenges"
            aria-labelledby="challenges-heading"
            className="border-t border-[var(--color-border)] pt-10"
          >
            <Metadata accent className="block font-medium">
              06 · Challenges and Solutions
            </Metadata>
            <h2
              id="challenges-heading"
              className="mt-2 text-2xl font-semibold text-[var(--color-text-primary)]"
            >
              Challenges & Solutions
            </h2>
            <div className="mt-5 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {cs.challenges.map((item) => (
                <div key={item.challenge} className="py-4">
                  <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                    {item.challenge}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.solution}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            id="results"
            aria-labelledby="results-heading"
            className="border-t border-[var(--color-border)] pt-10"
          >
            <Metadata accent className="block font-medium">
              07 · Results
            </Metadata>
            <h2
              id="results-heading"
              className="mt-2 text-2xl font-semibold text-[var(--color-text-primary)]"
            >
              Engineering Outcomes
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-primary)]">
              {cs.results.summary}
            </p>
            <ul className="mt-4 space-y-2.5">
              {cs.results.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-text-primary)]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--color-brand-accent)]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <section
            id="technologies"
            aria-labelledby="technologies-heading"
            className="border-t border-[var(--color-border)] pt-10"
          >
            <Metadata accent className="block font-medium">
              08 · Technologies
            </Metadata>
            <h2
              id="technologies-heading"
              className="mt-2 text-2xl font-semibold text-[var(--color-text-primary)]"
            >
              Technologies Used
            </h2>
            <div className="mt-5 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {cs.technologies.map((group) => (
                <div
                  key={group.group}
                  className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-[200px_1fr]"
                >
                  <span className="text-sm font-medium text-[var(--color-text-primary)]">
                    {group.group}
                  </span>
                  <span className="font-mono text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    {group.items.join(" · ")}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-8">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[var(--color-brand-accent)] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to All Projects</span>
            </Link>
            <Link
              href="/#contact"
              className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--color-text-secondary)] hover:text-[var(--color-brand-accent)]"
            >
              Get in Touch →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
