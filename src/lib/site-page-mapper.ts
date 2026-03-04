import type {
  FeatureItem,
  LinkItem,
  MediaAsset,
  SitePage,
  SitePageBlock,
} from "@/payload/defaultPages";

type PayloadPageDoc = {
  id?: string;
  layout?: Array<Record<string, unknown>>;
  navigationGroup?: string;
  navigationLabel?: string;
  navigationOrder?: number;
  path?: string;
  slug?: string;
  title?: string;
};

function isLinkItemArray(value: unknown): value is LinkItem[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        item &&
        typeof item === "object" &&
        typeof item.label === "string" &&
        typeof item.url === "string",
    )
  );
}

function isFeatureItemArray(value: unknown): value is FeatureItem[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        item &&
        typeof item === "object" &&
        typeof item.title === "string" &&
        typeof item.body === "string",
    )
  );
}

function mapBlock(block: Record<string, unknown>): SitePageBlock | null {
  const blockType = block.blockType;

  if (blockType === "hero" && typeof block.title === "string" && typeof block.intro === "string") {
    return {
      asideHeading:
        typeof block.asideHeading === "string" ? block.asideHeading : undefined,
      asideLinks: isLinkItemArray(block.asideLinks) ? block.asideLinks : [],
      blockType,
      id: typeof block.id === "string" ? block.id : undefined,
      intro: block.intro,
      isDark: block.isDark !== false,
      title: block.title,
    };
  }

  if (
    blockType === "textSection" &&
    typeof block.heading === "string" &&
    typeof block.body === "string"
  ) {
    return {
      blockType,
      body: block.body,
      heading: block.heading,
      id: typeof block.id === "string" ? block.id : undefined,
      variant: block.variant === "homeStandard" ? "homeStandard" : "default",
    };
  }

  if (
    blockType === "featureList" &&
    typeof block.heading === "string" &&
    typeof block.videoUrl === "string" &&
    isFeatureItemArray(block.items)
  ) {
    return {
      blockType,
      heading: block.heading,
      id: typeof block.id === "string" ? block.id : undefined,
      items: block.items,
      links: isLinkItemArray(block.links) ? block.links : [],
      videoUrl: block.videoUrl,
    };
  }

  if (
    blockType === "highlightCard" &&
    typeof block.linkUrl === "string" &&
    typeof block.body === "string"
  ) {
    const image =
      block.image && typeof block.image === "object"
        ? (block.image as Partial<MediaAsset>)
        : null;

    if (
      !image ||
      typeof image.url !== "string" ||
      typeof image.alt !== "string" ||
      typeof image.width !== "number" ||
      typeof image.height !== "number"
    ) {
      return null;
    }

    return {
      blockType,
      body: block.body,
      id: typeof block.id === "string" ? block.id : undefined,
      image: {
        alt: image.alt,
        filename: typeof image.filename === "string" ? image.filename : undefined,
        height: image.height,
        id:
          typeof image.id === "string" || typeof image.id === "number"
            ? image.id
            : undefined,
        url: image.url,
        width: image.width,
      },
      linkUrl: block.linkUrl,
    };
  }

  return null;
}

export function mapPage(doc: PayloadPageDoc): SitePage | null {
  if (
    typeof doc.title !== "string" ||
    typeof doc.slug !== "string" ||
    typeof doc.path !== "string"
  ) {
    return null;
  }

  const layout = Array.isArray(doc.layout)
    ? doc.layout
        .map((block) =>
          block && typeof block === "object"
            ? mapBlock(block as Record<string, unknown>)
            : null,
        )
        .filter((block): block is SitePageBlock => Boolean(block))
    : [];

  if (!layout.length) {
    return null;
  }

  return {
    id: doc.id,
    layout,
    navigationGroup:
      typeof doc.navigationGroup === "string" ? doc.navigationGroup : undefined,
    navigationLabel:
      typeof doc.navigationLabel === "string" ? doc.navigationLabel : undefined,
    navigationOrder:
      typeof doc.navigationOrder === "number" ? doc.navigationOrder : undefined,
    path: doc.path,
    slug: doc.slug,
    title: doc.title,
  };
}
