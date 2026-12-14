import { profileData } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Metadata } from "@/components/ui/Metadata";

export function About() {
  return (
    <SectionHeading
      id="about"
      index="01"
      label="About"
      title="Applied machine learning, computer vision, and AWS systems."
      description="Two-plus years shipping vision, retrieval, and ML workflows beyond experimentation."
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.35fr_0.9fr] lg:gap-10">
        <div className="space-y-4">
          {profileData.aboutParagraphs.map((paragraph, idx) => (
            <p
              key={`about-p-${idx}`}
              className="max-w-[62ch] text-base leading-relaxed text-[var(--color-text-primary)]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <aside className="space-y-6">
          <blockquote className="border-l-2 border-[var(--color-brand-accent)] bg-[var(--color-surface-interactive)] p-5">
            <Metadata accent className="block font-medium">
              Working Note
            </Metadata>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-primary)]">
              &ldquo;{profileData.personalityNote}&rdquo;
            </p>
          </blockquote>

          <div className="border-t border-[var(--color-border)] pt-5">
            <Metadata accent className="block font-medium">
              Core Engineering Areas
            </Metadata>
            <ul className="mt-3 space-y-2">
              {profileData.focusAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-start gap-2.5 text-sm text-[var(--color-text-primary)]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--color-brand-accent)]"
                    aria-hidden="true"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </SectionHeading>
  );
}
