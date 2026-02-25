"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { StackedNav, StackedNavLink } from "@nice-digital/nds-stacked-nav";

type AboutSectionNavItem = {
  slug: string;
  navLabel: string;
};

type AboutUsNavProps = {
  sections: AboutSectionNavItem[];
};

export default function AboutUsNav({ sections }: AboutUsNavProps) {
  const pathname = usePathname() || "";
  const currentSlug = pathname.split("/")[2] || sections[0]?.slug;

  return (
    <StackedNav aria-label="About us navigation" label="About us">
      {sections.map((section) => (
        <StackedNavLink
          destination={`/about-us/${section.slug}`}
          elementType={Link}
          isCurrent={section.slug === currentSlug}
          key={section.slug}
          label={section.navLabel}
          method="href"
        />
      ))}
    </StackedNav>
  );
}
