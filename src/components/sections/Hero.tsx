import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import profilePhoto from "@/assets/sriram.png";
import { profileData } from "@/data/profile";
import { Metadata } from "@/components/ui/Metadata";
import { TextLink } from "@/components/ui/TextLink";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="pb-14 pt-10 sm:pb-20 sm:pt-16"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-4">
        <Metadata accent className="font-medium">
          {profileData.name} · {profileData.role}
        </Metadata>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--color-text-secondary)]">
          <MapPin
            className="h-3 w-3 shrink-0 text-[var(--color-brand-accent)]"
            aria-hidden="true"
          />
          {profileData.location}
        </span>
      </div>

      <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:mt-14 lg:grid-cols-[1fr_272px] lg:gap-12">
        <div className="min-w-0">
          <h1
            id="hero-heading"
            className="text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-5xl lg:text-[3.75rem]"
          >
            <span className="block">{profileData.headlineLines[0]}</span>
            <span className="mt-1 block text-[var(--color-brand-accent)]">
              {profileData.headlineLines[1]}
            </span>
          </h1>

          <p className="mt-5 font-mono text-xs uppercase tracking-[0.09em] text-[var(--color-text-secondary)] sm:text-sm">
            {profileData.secondaryTagline}
          </p>

          <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-[var(--color-text-primary)] sm:text-lg">
            {profileData.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--color-brand-accent)] bg-[var(--color-brand-accent)] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:bg-[var(--color-brand-accent-hover)]"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <Link
              href="#contact"
              className="inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-[0.08em] text-[var(--color-text-primary)] underline decoration-[var(--color-brand-accent)]/40 underline-offset-4 transition-colors hover:text-[var(--color-brand-accent)] hover:decoration-[var(--color-brand-accent)]"
            >
              Contact
            </Link>

            <div className="flex items-center gap-6 text-sm">
              <TextLink href={profileData.links.github} external>
                GitHub
              </TextLink>
              <TextLink href={profileData.links.linkedin} external>
                LinkedIn
              </TextLink>
            </div>
          </div>
        </div>

        <figure className="w-[220px] border border-[var(--color-border)] bg-[var(--color-bg)] p-3 sm:w-[248px] lg:w-full">
          <div className="bg-[var(--color-surface-interactive-subtle)] p-2">
            <Image
              src={profilePhoto}
              alt="Portrait of Sriram K, AI/ML Engineer"
              priority
              sizes="(max-width: 640px) 220px, (max-width: 1024px) 248px, 272px"
              className="block h-auto w-full object-contain"
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between border-t border-[var(--color-border)] pt-2.5 font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--color-text-secondary)]">
            <span>Fig. 00</span>
            <span className="text-[var(--color-brand-accent)]">Sriram K</span>
          </figcaption>
        </figure>
      </div>

      <dl className="mt-12 grid grid-cols-1 gap-4 border-y border-[var(--color-border)] py-5 sm:grid-cols-3 sm:gap-6">
        <div>
          <dt>
            <Metadata>Current Role</Metadata>
          </dt>
          <dd className="mt-1 text-sm font-medium text-[var(--color-text-primary)]">
            AI/ML Engineer · Aug 2026 – Present
          </dd>
        </div>
        <div>
          <dt>
            <Metadata>Organization</Metadata>
          </dt>
          <dd className="mt-1 text-sm font-medium text-[var(--color-text-primary)]">
            {profileData.employer}
          </dd>
        </div>
        <div>
          <dt>
            <Metadata>Education</Metadata>
          </dt>
          <dd className="mt-1 text-sm font-medium text-[var(--color-text-primary)]">
            {profileData.education}
          </dd>
        </div>
      </dl>
    </section>
  );
}
