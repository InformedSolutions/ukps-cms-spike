import "server-only";
import { cache } from "react";
import { getPayload } from "payload";
import config from "@payload-config";
import {
  defaultAboutPath,
  defaultPages,
  type SitePage,
} from "@/payload/defaultPages";
import { mapPage } from "@/lib/site-page-mapper";

export { defaultAboutPath, defaultPages };

const getPayloadClient = cache(async () => getPayload({ config }));

function getDefaultPageByPath(path: string) {
  return defaultPages.find((page) => page.path === path) ?? null;
}

function getDefaultPagesByNavigationGroup(group: string) {
  return defaultPages
    .filter((page) => page.navigationGroup === group)
    .sort((left, right) => (left.navigationOrder ?? 0) - (right.navigationOrder ?? 0));
}

export const getAllPages = cache(async (): Promise<SitePage[]> => {
  try {
    const payload = await getPayloadClient();
    const result = await payload.find({
      collection: "pages",
      limit: 100,
      pagination: false,
      sort: "path",
    });

    const pages = result.docs
      .map((doc) => mapPage(doc as Record<string, unknown>))
      .filter((doc): doc is SitePage => Boolean(doc));

    return pages.length ? pages : defaultPages;
  } catch {
    return defaultPages;
  }
});

export const getPageByPath = cache(async (path: string): Promise<SitePage | null> => {
  try {
    const payload = await getPayloadClient();
    const result = await payload.find({
      collection: "pages",
      limit: 1,
      pagination: false,
      where: {
        path: {
          equals: path,
        },
      },
    });

    const page = result.docs
      .map((doc) => mapPage(doc as Record<string, unknown>))
      .find((doc): doc is SitePage => Boolean(doc));

    return page ?? getDefaultPageByPath(path);
  } catch {
    return getDefaultPageByPath(path);
  }
});

export const getPagesByNavigationGroup = cache(
  async (group: string): Promise<SitePage[]> => {
    try {
      const payload = await getPayloadClient();
      const result = await payload.find({
        collection: "pages",
        limit: 100,
        pagination: false,
        sort: "navigationOrder",
        where: {
          navigationGroup: {
            equals: group,
          },
        },
      });

      const pages = result.docs
        .map((doc) => mapPage(doc as Record<string, unknown>))
        .filter((doc): doc is SitePage => Boolean(doc));

      return pages.length ? pages : getDefaultPagesByNavigationGroup(group);
    } catch {
      return getDefaultPagesByNavigationGroup(group);
    }
  },
);
