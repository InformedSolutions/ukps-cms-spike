import type { MediaAsset } from "@/payload/defaultPages";

export type NavLinkItem = {
  href: string;
  label: string;
};

export type HeaderContent = {
  cta: NavLinkItem;
  logo: MediaAsset;
  navigation: NavLinkItem[];
};

export type FooterAssociateItem = {
  image: MediaAsset;
  linkUrl?: string;
};

export type FooterContent = {
  associates: FooterAssociateItem[];
  associatesHeading: string;
  footerLinks: NavLinkItem[];
  providedHeading: string;
  providedLogo: MediaAsset;
  providedLogoLinkUrl?: string;
};

export const defaultHeaderContent: HeaderContent = {
  cta: {
    href: "/login",
    label: "Sign in / Register",
  },
  logo: {
    alt: "UK PharmaScan logo",
    filename: "uk-pharmascan-logo.png",
    height: 82,
    url: "/uk-pharmascan-logo.png",
    width: 750,
  },
  navigation: [
    {
      href: "/",
      label: "Home",
    },
    {
      href: "/about-us",
      label: "About us",
    },
  ],
};

export const defaultFooterContent: FooterContent = {
  associates: [
    {
      image: {
        alt: "Association of the British Pharmaceutical Industry logo",
        filename: "footer-abpi-logo.png",
        height: 139,
        url: "/footer-abpi-logo.png",
        width: 154,
      },
    },
    {
      image: {
        alt: "Department of Health logo",
        filename: "footer-doh-logo.png",
        height: 501,
        url: "/footer-doh-logo.png",
        width: 620,
      },
    },
    {
      image: {
        alt: "Welsh Government logo",
        filename: "footer-wag-logo.png",
        height: 228,
        url: "/footer-wag-logo.png",
        width: 239,
      },
    },
    {
      image: {
        alt: "Scottish Government logo",
        filename: "footer-sg-logo.png",
        height: 67,
        url: "/footer-sg-logo.png",
        width: 357,
      },
    },
    {
      image: {
        alt: "Northern Ireland Department of Health logo",
        filename: "footer-ni-doh-logo.png",
        height: 642,
        url: "/footer-ni-doh-logo.png",
        width: 1704,
      },
    },
  ],
  associatesHeading: "In association with",
  footerLinks: [
    {
      href: "https://www.ukpharmascan.org.uk/tsandcs",
      label: "Terms and conditions",
    },
    {
      href: "https://www.ukpharmascan.org.uk/accessibility",
      label: "Accessibility",
    },
    {
      href: "https://www.ukpharmascan.org.uk/contactus",
      label: "Contact us",
    },
    {
      href: "https://www.nice.org.uk/cookies",
      label: "Cookies",
    },
  ],
  providedHeading: "Provided by",
  providedLogo: {
    alt: "National Institute for Health and Care Excellence logo",
    filename: "footer-nice-logo.png",
    height: 52,
    url: "/footer-nice-logo.png",
    width: 500,
  },
};
