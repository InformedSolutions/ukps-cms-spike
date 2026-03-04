import { notFound } from "next/navigation";
import LivePreviewPage from "@/components/live-preview-page";
import SiteBreadcrumbs from "@/components/site-breadcrumbs";
import { getPageByPath } from "@/lib/payload-content";
import { getSiteNavigation } from "@/lib/site-navigation";

type DynamicPageProps = {
  params: Promise<{
    slug: string[];
  }>;
};

export default async function DynamicPage({ params }: DynamicPageProps) {
  const { slug } = await params;
  const path = `/${slug.join("/")}`;
  const [navigation, page] = await Promise.all([
    getSiteNavigation(),
    getPageByPath(path),
  ]);

  if (!page) {
    notFound();
  }

  return (
    <>
      {path !== "/home" ? (
        <SiteBreadcrumbs pageTitlesByPath={navigation.pageTitlesByPath} />
      ) : null}
      <LivePreviewPage page={page} />
    </>
  );
}
