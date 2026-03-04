import "server-only";
import { cache } from "react";
import {
  defaultAboutPath,
  getAllPages,
  getPagesByNavigationGroup,
} from "@/lib/payload-content";
import { getHeaderContent } from "@/lib/site-chrome";

export type NavigationLink = {
  href: string;
  label: string;
};

export type SiteNavigation = {
  aboutLinks: NavigationLink[];
  defaultAboutPath: string;
  mainLinks: NavigationLink[];
  pageTitlesByPath: Record<string, string>;
};

export const getSiteNavigation = cache(async (): Promise<SiteNavigation> => {
  const [allPages, headerContent, aboutPages] = await Promise.all([
    getAllPages(),
    getHeaderContent(),
    getPagesByNavigationGroup("about-us"),
  ]);

  const pageTitlesByPath = Object.fromEntries(
    allPages.map((page) => [page.path, page.title]),
  );

  return {
    aboutLinks: aboutPages.map((page) => ({
      href: page.path,
      label: page.navigationLabel || page.title,
    })),
    defaultAboutPath,
    mainLinks: headerContent.navigation,
    pageTitlesByPath,
  };
});
