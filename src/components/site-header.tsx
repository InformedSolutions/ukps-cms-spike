"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@nice-digital/nds-button";
import {
  HorizontalNav,
  HorizontalNavLink,
} from "@nice-digital/nds-horizontal-nav";
import type { HeaderContent } from "@/payload/defaultSiteChrome";

type SiteHeaderProps = {
  content: HeaderContent;
};

export default function SiteHeader({ content }: SiteHeaderProps) {
  const pathname = usePathname();

  return (
    <header className="site-header" role="banner">
      <div className="container site-header__top">
        <Link className="site-header__brand" href="/">
          <Image
            alt={content.logo.alt}
            className="site-header__logo"
            height={content.logo.height}
            priority
            src={content.logo.url}
            width={content.logo.width}
          />
        </Link>
        <Button to={content.cta.href} variant={Button.variants.inverse}>
          {content.cta.label}
        </Button>
      </div>

      <div className="site-header__nav-wrap">
        <div className="container">
          <HorizontalNav aria-label="Main navigation">
            {content.navigation.map((item) => {
              const isCurrent =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <HorizontalNavLink
                  destination={item.href}
                  elementType={Link}
                  isCurrent={isCurrent}
                  key={item.href}
                  method="href"
                >
                  {item.label}
                </HorizontalNavLink>
              );
            })}
          </HorizontalNav>
        </div>
      </div>
    </header>
  );
}
