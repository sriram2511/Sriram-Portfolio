import { projectsData } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectAccordion } from "@/components/interactive/ProjectAccordion";

export function Projects() {
  return (
    <SectionHeading
      id="projects"
      index="03"
      label="Projects"
      title="Selected systems & technical case studies."
      description="Featuring Visual Search & Retrieval System alongside applied RAG, risk-scoring, and deep-learning systems."
    >
      <ProjectAccordion projects={projectsData} />
    </SectionHeading>
  );
}
