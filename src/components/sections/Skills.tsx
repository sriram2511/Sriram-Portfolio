import { skillsData } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Metadata } from "@/components/ui/Metadata";

export function Skills() {
  return (
    <SectionHeading
      id="skills"
      index="04"
      label="Skills"
      title="Technical inventory across ML, vision, retrieval, and cloud."
      description="Structured by engineering domain without arbitrary proficiency scores."
    >
      <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
        {skillsData.map((category) => (
          <div
            key={category.id}
            className="border-t border-[var(--color-border)] pt-4"
          >
            <div className="flex items-baseline gap-2.5">
              <Metadata accent className="font-medium">
                {category.index}
              </Metadata>
              <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                {category.title}
              </h3>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {category.items.join(" · ")}
            </p>
          </div>
        ))}
      </div>
    </SectionHeading>
  );
}
