import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Metadata } from "@/components/ui/Metadata";

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-[1120px] px-5 py-24 sm:px-8 lg:px-10">
      <Metadata accent className="block font-medium">
        404 · Page Not Found
      </Metadata>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
        The requested document could not be found.
      </h1>
      <p className="mt-4 max-w-[52ch] text-base text-[var(--color-text-secondary)]">
        This route does not correspond to a published section or project case study.
      </p>
      <div className="mt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 border border-[var(--color-brand-accent)] bg-[var(--color-brand-accent)] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-white transition-colors hover:bg-[var(--color-brand-accent-hover)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Return to Portfolio</span>
        </Link>
      </div>
    </div>
  );
}
