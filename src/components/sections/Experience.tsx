import { experienceGroups } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExperienceAccordion } from "@/components/interactive/ExperienceAccordion";

export function Experience() {
  return (
    <SectionHeading
      id="experience"
      index="02"
      label="Experience"
      title="Engineering & data science progression."
      description="Expand any role along the timeline to inspect responsibilities, evaluation metrics, and cloud stack."
    >
      <ExperienceAccordion groups={experienceGroups} />
    </SectionHeading>
  );
}
