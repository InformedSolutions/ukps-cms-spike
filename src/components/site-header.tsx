"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@nice-digital/nds-button";
import {
  HorizontalNav,
  HorizontalNavLink,
} from "@nice-digital/nds-horizontal-nav";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About us" },
];

export default function SiteHeader() {
  const pathname = usePathname() || "";

  return (
    <header className="site-header" role="banner">
      <div className="container site-header__top">
        <Link className="site-header__brand" href="/">
          <Image
            alt="UK PharmaScan logo"
            className="site-header__logo"
            height={82}
            priority
            src="/uk-pharmascan-logo.png"
            width={750}
          />
        </Link>
        <Button to="/login" variant={Button.variants.inverse}>
          Sign in / Register
        </Button>
      </div>

      <div className="site-header__nav-wrap">
        <div className="container">
          <HorizontalNav aria-label="Main navigation">
            {navItems.map((item) => {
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
