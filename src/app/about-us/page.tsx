import { redirect } from "next/navigation";
import client from "../../../tina/__generated__/client";

export default async function AboutUsIndexPage() {
  const sectionsResult = await client.queries.aboutSectionConnection();
  const nodes = (sectionsResult.data.aboutSectionConnection.edges || [])
    .map((edge) => edge?.node)
    .filter((node): node is NonNullable<typeof node> => Boolean(node?._sys.filename));

  const firstSectionSlug = nodes.sort((a, b) => (a.order || 0) - (b.order || 0))[0]
    ?._sys.filename;

  if (!firstSectionSlug) {
    redirect("/");
  }

  redirect(`/about-us/${firstSectionSlug}`);
}
