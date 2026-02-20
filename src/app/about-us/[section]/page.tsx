import { notFound } from "next/navigation";
import AboutSectionContent from "@/components/tina/about-section-content";
import client from "../../../../tina/__generated__/client";

type AboutSubPageProps = {
  params: Promise<{ section: string }>;
};

export default async function AboutSubPage({ params }: AboutSubPageProps) {
  const { section } = await params;
  const variables = { relativePath: `${section}.md` };

  try {
    const result = await client.queries.aboutSection(variables);
    return (
      <AboutSectionContent
        data={result.data}
        query={result.query}
        variables={result.variables}
      />
    );
  } catch {
    notFound();
  }
}

export async function generateStaticParams() {
  const sectionsResult = await client.queries.aboutSectionConnection();
  const nodes = (sectionsResult.data.aboutSectionConnection.edges || [])
    .map((edge) => edge?.node)
    .filter((node): node is NonNullable<typeof node> => Boolean(node?._sys.filename));

  return nodes
    .sort((a, b) => (a.order || 0) - (b.order || 0))
    .map((node) => ({ section: node._sys.filename }));
}
