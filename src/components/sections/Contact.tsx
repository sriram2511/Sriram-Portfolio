import { profileData } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Metadata } from "@/components/ui/Metadata";
import { TextLink } from "@/components/ui/TextLink";

export function Contact() {
  const phoneHref = `tel:${profileData.links.phone.replace(/\s+/g, "")}`;

  return (
    <SectionHeading
      id="contact"
      index="06"
      label="Contact"
      title="Correspondence & direct channels."
      description="Available for discussions on applied ML, computer vision systems, RAG pipelines, and AWS engineering."
    >
      <div className="grid grid-cols-1 gap-x-10 gap-y-6 border-y border-[var(--color-border)] py-6 sm:grid-cols-2">
        <div>
          <Metadata className="block">Email</Metadata>
          <div className="mt-1.5 text-sm">
            <TextLink href={`mailto:${profileData.links.email}`}>
              {profileData.links.email}
            </TextLink>
          </div>
        </div>

        <div>
          <Metadata className="block">Phone</Metadata>
          <div className="mt-1.5 text-sm">
            <TextLink href={phoneHref}>{profileData.links.phone}</TextLink>
          </div>
        </div>

        <div>
          <Metadata className="block">LinkedIn</Metadata>
          <div className="mt-1.5 text-sm">
            <TextLink href={profileData.links.linkedin} external>
              linkedin.com/in/sriram01
            </TextLink>
          </div>
        </div>

        <div>
          <Metadata className="block">GitHub</Metadata>
          <div className="mt-1.5 text-sm">
            <TextLink href={profileData.links.github} external>
              github.com/sriram2511
            </TextLink>
          </div>
        </div>

        <div>
          <Metadata className="block">Portfolio</Metadata>
          <div className="mt-1.5 text-sm">
            <TextLink href={profileData.links.portfolio} external>
              sriram-k.netlify.app
            </TextLink>
          </div>
        </div>

        <div>
          <Metadata className="block">Location</Metadata>
          <p className="mt-1.5 text-sm text-[var(--color-text-primary)]">
            {profileData.location}
          </p>
        </div>
      </div>
    </SectionHeading>
  );
}
