"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { id: "about", label: "About", href: "/#about" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "education", label: "Education", href: "/#education" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export function Navigation() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const isProjectRoute = pathname.startsWith("/projects");

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -60% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isItemActive = (id: string) => {
    if (isProjectRoute) {
      return id === "projects";
    }
    return pathname === "/" && activeId === id;
  };

  return (
    <nav aria-label="Primary navigation">
      <ul className="hidden items-center gap-5 md:flex lg:gap-7">
        {NAV_ITEMS.map((item) => {
          const active = isItemActive(item.id);
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-1 text-sm whitespace-nowrap transition-colors duration-150 ${
                  active
                    ? "font-medium text-[var(--color-brand-accent)]"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                }`}
              >
                {item.label}
                {active ? (
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[var(--color-brand-accent)]"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        aria-expanded={mobileOpen}
        aria-controls="mobile-nav-menu"
        aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setMobileOpen((prev) => !prev)}
        className="inline-flex h-11 w-11 items-center justify-center border border-[var(--color-border)] text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-brand-accent)] hover:text-[var(--color-brand-accent)] md:hidden"
      >
        {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>

      {mobileOpen ? (
        <div
          id="mobile-nav-menu"
          className="absolute inset-x-0 top-full border-b border-[var(--color-border)] bg-[var(--color-bg)] px-5 py-3 shadow-sm md:hidden"
        >
          <ul className="divide-y divide-[var(--color-border)]">
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item.id);
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-[44px] items-center justify-between py-2 text-sm ${
                      active
                        ? "font-medium text-[var(--color-brand-accent)]"
                        : "text-[var(--color-text-primary)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active ? (
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-brand-accent)]">
                        Active
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </nav>
  );
}
