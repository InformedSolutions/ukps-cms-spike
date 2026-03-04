"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Breadcrumb, Breadcrumbs } from "@nice-digital/nds-breadcrumbs";

type Crumb = {
  href: string;
  label: string;
};

type SiteBreadcrumbsProps = {
  pageTitlesByPath: Record<string, string>;
};

function humanizeSegment(segment: string) {
  return decodeURIComponent(segment)
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function getCrumbs(pathname: string, pageTitlesByPath: Record<string, string>): Crumb[] {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) {
    return [{ href: "/", label: "Home" }];
  }

  const crumbs: Crumb[] = [{ href: "/", label: "Home" }];

  segments.forEach((segment, index) => {
    const href = `/${segments.slice(0, index + 1).join("/")}`;

    crumbs.push({ href, label: pageTitlesByPath[href] ?? humanizeSegment(segment) });
  });

  return crumbs;
}

export default function SiteBreadcrumbs({ pageTitlesByPath }: SiteBreadcrumbsProps) {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  const crumbs = getCrumbs(pathname, pageTitlesByPath);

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
