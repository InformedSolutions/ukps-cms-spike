"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { StackedNav, StackedNavLink } from "@nice-digital/nds-stacked-nav";
import {
  aboutSections,
  defaultAboutSection,
  getAboutSectionBySlug,
} from "./about-sections";

export default function AboutUsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const currentSlug = pathname.split("/")[2] || defaultAboutSection.slug;
  const currentSection =
    getAboutSectionBySlug(currentSlug) ?? defaultAboutSection;

  return (
    <>
      <div className="page-header">
        <h1 className="page-header__heading">About us</h1>
      </div>

      <div className="about-layout">
        <aside className="about-layout__nav">
          <StackedNav aria-label="About us navigation" label="About us">
            {aboutSections.map((section) => (
              <StackedNavLink
                destination={`/about-us/${section.slug}`}
                elementType={Link}
                isCurrent={section.slug === currentSection.slug}
                key={section.slug}
                label={section.navLabel}
                method="href"
              />
            ))}
          </StackedNav>
        </aside>

        <section className="about-layout__content">{children}</section>
      </div>
    </>
  );
}
