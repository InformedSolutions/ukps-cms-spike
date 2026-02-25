import AboutUsNav from "@/components/about-us-nav";
import client from "../../../tina/__generated__/client";

export default async function AboutUsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sectionsResult = await client.queries.aboutSectionConnection();
  const nodes = (sectionsResult.data.aboutSectionConnection.edges || [])
    .map((edge) => edge?.node)
    .filter((node): node is NonNullable<typeof node> => Boolean(node?._sys.filename));

  const sections = nodes
    .map((node) => {
      if (!node.navLabel) return null;
      return {
        slug: node._sys.filename,
        navLabel: node.navLabel,
        order: node.order || 0,
      };
    })
    .filter(
      (item): item is { slug: string; navLabel: string; order: number } =>
        Boolean(item)
    )
    .sort((a, b) => a.order - b.order)
    .map(({ slug, navLabel }) => ({ slug, navLabel }));

  return (
    <>
      <div className="page-header">
        <h1 className="page-header__heading">About us</h1>
      </div>

      <div className="about-layout">
        <aside className="about-layout__nav">
          <AboutUsNav sections={sections} />
        </aside>

        <section className="about-layout__content">{children}</section>
      </div>
    </>
  );
}
