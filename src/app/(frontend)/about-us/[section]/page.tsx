import { notFound } from "next/navigation";
import LivePreviewPage from "@/components/live-preview-page";
import { getPageByPath } from "@/lib/payload-content";

type AboutSubPageProps = {
  params: Promise<{ section: string }>;
};

export default async function AboutSubPage({ params }: AboutSubPageProps) {
  const { section } = await params;
  const page = await getPageByPath(`/about-us/${section}`);

  if (!page) {
    notFound();
  }

  return <LivePreviewPage page={page} />;
}
