"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Breadcrumb, Breadcrumbs } from "@nice-digital/nds-breadcrumbs";
import { getAboutSectionBySlug } from "@/app/about-us/about-sections";

type Crumb = {
  href: string;
  label: string;
};

function humanizeSegment(segment: string) {
  return decodeURIComponent(segment)
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function getCrumbs(pathname: string): Crumb[] {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) {
    return [{ href: "/", label: "Home" }];
  }

  const crumbs: Crumb[] = [{ href: "/", label: "Home" }];

  segments.forEach((segment, index) => {
    const href = `/${segments.slice(0, index + 1).join("/")}`;

    if (index === 0 && segment === "about-us") {
      crumbs.push({ href, label: "About us" });
      return;
    }

    if (segments[0] === "about-us" && index === 1) {
      const aboutSection = getAboutSectionBySlug(segment);
      crumbs.push({ href, label: aboutSection?.navLabel ?? humanizeSegment(segment) });
      return;
    }

    crumbs.push({ href, label: humanizeSegment(segment) });
  });

  return crumbs;
}

export default function SiteBreadcrumbs() {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  const crumbs = getCrumbs(pathname);

  return (
    <Breadcrumbs className="site-breadcrumbs">
      {crumbs.map((crumb, index) => {
        const isLast = index === crumbs.length - 1;

        if (isLast) {
          return <Breadcrumb key={crumb.href}>{crumb.label}</Breadcrumb>;
        }

        return (
          <Breadcrumb elementType={Link} key={crumb.href} method="href" to={crumb.href}>
            {crumb.label}
          </Breadcrumb>
        );
      })}
    </Breadcrumbs>
  );
}
