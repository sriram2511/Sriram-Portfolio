import { ArrowDown, ArrowRight } from "lucide-react";
import type { ProjectPipelineStage } from "@/types/portfolio";
import { Metadata } from "./Metadata";

interface ArchitectureDiagramProps {
  ingestionPipeline: ProjectPipelineStage[];
  queryPipeline: ProjectPipelineStage[];
}

function PipelineTrack({
  trackLabel,
  trackSubtitle,
  stages,
  accentSurface = false,
}: {
  trackLabel: string;
  trackSubtitle: string;
  stages: ProjectPipelineStage[];
  accentSurface?: boolean;
}) {
  return (
    <div
      className={`border p-4 sm:p-6 ${
        accentSurface
          ? "border-[var(--color-border-accent)] bg-[var(--color-surface-interactive)]"
          : "border-[var(--color-border)] bg-[var(--color-bg)]"
      }`}
    >
      <div className="flex flex-col gap-1 border-b border-[var(--color-border)] pb-3 sm:flex-row sm:items-baseline sm:justify-between">
        <Metadata accent>{trackLabel}</Metadata>
        <span className="text-xs text-[var(--color-text-secondary)]">
          {trackSubtitle}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
        {stages.map((stage, idx) => (
          <div key={stage.label} className="relative flex flex-col">
            <div className="flex flex-1 flex-col justify-between border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5 sm:p-4">
              <div>
                <p className="font-mono text-xs font-medium text-[var(--color-text-primary)]">
                  {stage.label}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  {stage.detail}
                </p>
              </div>
              <p className="mt-3 border-t border-[var(--color-border)] pt-2 font-mono text-[11px] text-[var(--color-brand-accent)]">
                {stage.tech}
              </p>
            </div>

            {idx < stages.length - 1 ? (
              <div
                className="flex items-center justify-center py-1 text-[var(--color-brand-accent)] md:hidden"
                aria-hidden="true"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </div>
            ) : null}

            {idx < stages.length - 1 ? (
              <div
                className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 items-center justify-center bg-[var(--color-bg)] p-0.5 text-[var(--color-brand-accent)] md:flex"
                aria-hidden="true"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ArchitectureDiagram({
  ingestionPipeline,
  queryPipeline,
}: ArchitectureDiagramProps) {
  return (
    <figure className="my-6 space-y-4">
      <PipelineTrack
        trackLabel="Track A · Offline Indexing"
        trackSubtitle="Reference video preparation & vector index population"
        stages={ingestionPipeline}
      />
      <PipelineTrack
        trackLabel="Track B · Query & Identification"
        trackSubtitle="Serverless orchestration, display localization & similarity matching"
        stages={queryPipeline}
        accentSurface
      />
      <figcaption className="font-mono text-[11px] text-[var(--color-text-secondary)]">
        Fig. 1 — Decoupled reference indexing and query-time identification tracks in Snap2It.
      </figcaption>
    </figure>
  );
}
