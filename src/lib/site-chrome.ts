import "server-only";
import { cache } from "react";
import { getPayload } from "payload";
import config from "@payload-config";
import type { MediaAsset } from "@/payload/defaultPages";
import {
  defaultFooterContent,
  defaultHeaderContent,
  type FooterAssociateItem,
  type FooterContent,
  type HeaderContent,
  type NavLinkItem,
} from "@/payload/defaultSiteChrome";

type MediaDoc = Partial<MediaAsset> | number | string | null | undefined;

function mapMedia(doc: MediaDoc): MediaAsset | null {
  if (!doc || typeof doc !== "object") {
    return null;
  }

  if (
    typeof doc.url !== "string" ||
    typeof doc.alt !== "string" ||
    typeof doc.width !== "number" ||
    typeof doc.height !== "number"
  ) {
    return null;
  }

  return {
    alt: doc.alt,
    filename: typeof doc.filename === "string" ? doc.filename : undefined,
    height: doc.height,
    id: typeof doc.id === "string" || typeof doc.id === "number" ? doc.id : undefined,
    url: doc.url,
    width: doc.width,
  };
}

function isNavLink(value: unknown): value is NavLinkItem {
  return (
    Boolean(value) &&
    typeof value === "object" &&
    typeof (value as NavLinkItem).href === "string" &&
    typeof (value as NavLinkItem).label === "string"
  );
}

type LinkDoc = {
  label?: string;
  page?: {
    path?: string;
  } | number | string | null;
  type?: string;
  url?: string;
};

function mapLink(value: unknown): NavLinkItem | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const link = value as LinkDoc;

  if (typeof link.label !== "string") {
    return null;
  }

  if (
    link.type === "reference" &&
    link.page &&
    typeof link.page === "object" &&
    typeof link.page.path === "string"
  ) {
    return {
      href: link.page.path,
      label: link.label,
    };
  }

  if (link.type === "custom" && typeof link.url === "string") {
    return {
      href: link.url,
      label: link.label,
    };
  }

  return null;
}

const getPayloadClient = cache(async () => getPayload({ config }));

export const getHeaderContent = cache(async (): Promise<HeaderContent> => {
  try {
    const payload = await getPayloadClient();
    const doc = await payload.findGlobal({
      slug: "header",
      depth: 2,
    });

    const logo = mapMedia(doc.logo as MediaDoc);
    const navigation = Array.isArray(doc.navigation)
      ? doc.navigation
          .map((item) => mapLink(item?.link))
          .filter((item): item is NavLinkItem => Boolean(item))
      : [];
    const cta = mapLink(doc.cta);

    if (!logo || !navigation.length || !cta) {
      return defaultHeaderContent;
    }

    return {
      cta,
      logo,
      navigation,
    };
  } catch {
    return defaultHeaderContent;
  }
});

export const getFooterContent = cache(async (): Promise<FooterContent> => {
  try {
    const payload = await getPayloadClient();
    const doc = await payload.findGlobal({
      slug: "footer",
      depth: 1,
    });

    const providedLogo = mapMedia(doc.providedLogo as MediaDoc);
    const associates = Array.isArray(doc.associates)
      ? doc.associates.reduce<FooterAssociateItem[]>((items, item) => {
          const image = mapMedia(item?.image as MediaDoc);

          if (!image) {
            return items;
          }

          items.push({
            image,
            linkUrl: typeof item?.linkUrl === "string" ? item.linkUrl : undefined,
          });

          return items;
        }, [])
      : [];
    const footerLinks = Array.isArray(doc.footerLinks)
      ? doc.footerLinks.filter(isNavLink)
      : [];

    if (
      !providedLogo ||
      !associates.length ||
      !footerLinks.length ||
      typeof doc.providedHeading !== "string" ||
      typeof doc.associatesHeading !== "string"
    ) {
      return defaultFooterContent;
    }

    return {
      associates,
      associatesHeading: doc.associatesHeading,
      footerLinks,
      providedHeading: doc.providedHeading,
      providedLogo,
      providedLogoLinkUrl:
        typeof doc.providedLogoLinkUrl === "string" ? doc.providedLogoLinkUrl : undefined,
    };
  } catch {
    return defaultFooterContent;
  }
});
