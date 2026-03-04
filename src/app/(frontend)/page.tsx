import { notFound } from "next/navigation";
import LivePreviewPage from "@/components/live-preview-page";
import { getPageByPath } from "@/lib/payload-content";

export default async function HomePage() {
  const homepage = await getPageByPath("/");

  if (!homepage) {
    notFound();
  }

  return <LivePreviewPage page={homepage} />;
}
