import type { Metadata as NextMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projectsData } from "@/data/projects";
import { Metadata } from "@/components/ui/Metadata";
import type { CaseStudyDetailBlock } from "@/types/portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

const CASE_STUDY_SECTIONS = [
  { id: "overview", label: "01 Project Overview" },
  { id: "problem-domain", label: "02 Problem Domain" },
  { id: "computer-vision-approach", label: "03 Computer Vision Approach" },
  { id: "image-preprocessing", label: "04 Image Preprocessing" },
  { id: "embedding-generation", label: "05 Embedding Generation" },
  { id: "similarity-retrieval", label: "06 Similarity Retrieval" },
  { id: "technologies", label: "07 Technologies Used" },
  { id: "challenges", label: "08 Engineering Challenges" },
  { id: "evaluation", label: "09 Evaluation & Results" },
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
    twitter: {
      card: "summary",
      title: `${project.title} | Sriram K`,
      description: project.shortDescription,
    },
  };
}

function CaseStudyBulletsSection({
  id,
  stepLabel,
  heading,
  block,
}: {
  id: string;
  stepLabel: string;
  heading: string;
  block: CaseStudyDetailBlock;
}) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="border-t border-[var(--color-border)] pt-10"
    >
      <Metadata accent className="block font-medium">
        {stepLabel}
      </Metadata>
      <h2
        id={headingId}
        className="mt-2 text-2xl font-semibold text-[var(--color-text-primary)]"
      >
        {heading}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-[var(--color-text-primary)]">
        {block.summary}
      </p>
      <ul className="mt-4 space-y-2.5">
        {block.points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]"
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
  );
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
              01 · Project Overview
            </Metadata>
            <h2
              id="overview-heading"
              className="mt-2 text-2xl font-semibold text-[var(--color-text-primary)]"
            >
              Project Overview
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-primary)]">
              {cs.overview}
            </p>
          </section>

          <section
            id="problem-domain"
            aria-labelledby="problem-domain-heading"
            className="border-t border-[var(--color-border)] pt-10"
          >
            <Metadata accent className="block font-medium">
              02 · Problem Domain
            </Metadata>
            <h2
              id="problem-domain-heading"
              className="mt-2 text-2xl font-semibold text-[var(--color-text-primary)]"
            >
              Problem Domain
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-primary)]">
              {cs.problemDomain}
            </p>
          </section>

          <CaseStudyBulletsSection
            id="computer-vision-approach"
            stepLabel="03 · Computer Vision Approach"
            heading="Computer Vision Approach"
            block={cs.computerVisionApproach}
          />

          <CaseStudyBulletsSection
            id="image-preprocessing"
            stepLabel="04 · Image Preprocessing"
            heading="Image Preprocessing"
            block={cs.imagePreprocessing}
          />

          <CaseStudyBulletsSection
            id="embedding-generation"
            stepLabel="05 · Embedding Generation"
            heading="Embedding Generation"
            block={cs.embeddingGeneration}
          />

          <CaseStudyBulletsSection
            id="similarity-retrieval"
            stepLabel="06 · Similarity Retrieval"
            heading="Similarity Retrieval"
            block={cs.similarityRetrieval}
          />

          <section
            id="technologies"
            aria-labelledby="technologies-heading"
            className="border-t border-[var(--color-border)] pt-10"
          >
            <Metadata accent className="block font-medium">
              07 · Technologies Used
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
                  className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-[220px_1fr]"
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

          <section
            id="challenges"
            aria-labelledby="challenges-heading"
            className="border-t border-[var(--color-border)] pt-10"
          >
            <Metadata accent className="block font-medium">
              08 · Engineering Challenges
            </Metadata>
            <h2
              id="challenges-heading"
              className="mt-2 text-2xl font-semibold text-[var(--color-text-primary)]"
            >
              Engineering Challenges
            </h2>
            <div className="mt-5 space-y-4">
              {cs.engineeringChallenges.map((item) => (
                <div
                  key={item.challenge}
                  className="border-l-2 border-[var(--color-brand-accent)] bg-[var(--color-surface-interactive)] p-4 sm:p-5"
                >
                  <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                    {item.challenge}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.approach}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            id="evaluation"
            aria-labelledby="evaluation-heading"
            className="border-t border-[var(--color-border)] pt-10"
          >
            <Metadata accent className="block font-medium">
              09 · Evaluation and Results
            </Metadata>
            <h2
              id="evaluation-heading"
              className="mt-2 text-2xl font-semibold text-[var(--color-text-primary)]"
            >
              Evaluation and Results
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-primary)]">
              {cs.evaluationAndResults.summary}
            </p>
            <ul className="mt-4 space-y-2.5">
              {cs.evaluationAndResults.points.map((point) => (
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
            {cs.evaluationAndResults.scopeNote ? (
              <p className="mt-5 border-t border-[var(--color-border)] pt-3 font-mono text-xs leading-relaxed text-[var(--color-text-secondary)]">
                {cs.evaluationAndResults.scopeNote}
              </p>
            ) : null}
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
