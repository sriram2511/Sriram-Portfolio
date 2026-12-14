import { certificationsData, educationData } from "@/data/education";
import { profileData } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Metadata } from "@/components/ui/Metadata";

export function Education() {
  return (
    <SectionHeading
      id="education"
      index="05"
      label="Education"
      title="Academic background, certifications & languages."
      description="Formal foundation in data science and computer science paired with continuous coursework."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-6">
          <Metadata accent className="block font-medium">
            Degrees
          </Metadata>

          <div className="space-y-4">
            {educationData.map((edu) => (
              <div
                key={edu.degree}
                className="border border-[var(--color-border)] bg-[var(--color-bg)] p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
                    {edu.degree}
                  </h3>
                  <span className="font-mono text-xs font-medium text-[var(--color-brand-accent)]">
                    {edu.gpa}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[var(--color-text-primary)]">
                  {edu.institution}
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.07em] text-[var(--color-text-secondary)]">
                  {edu.period}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-[var(--color-border)] pt-5">
            <Metadata accent className="block font-medium">
              Languages
            </Metadata>
            <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {profileData.languages.map((lang) => (
                <div key={lang.language}>
                  <dt className="text-sm font-medium text-[var(--color-text-primary)]">
                    {lang.language}
                  </dt>
                  <dd className="text-xs text-[var(--color-text-secondary)]">
                    {lang.proficiency}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="space-y-4">
          <Metadata accent className="block font-medium">
            Certifications
          </Metadata>

          <ul className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            {certificationsData.map((cert) => (
              <li
                key={`${cert.issuer}-${cert.title}`}
                className="flex flex-wrap items-baseline justify-between gap-2 py-3.5"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--color-brand-accent)]">
                    {cert.issuer}
                  </span>
                  <p className="mt-0.5 text-sm font-medium text-[var(--color-text-primary)]">
                    {cert.title}
                  </p>
                </div>

                {cert.highlight ? (
                  <span className="border border-[var(--color-border-accent)] bg-[var(--color-surface-interactive)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-brand-accent)]">
                    {cert.highlight}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionHeading>
  );
}
