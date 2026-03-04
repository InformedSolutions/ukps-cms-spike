import Link from "next/link";
import { StackedNav, StackedNavLink } from "@nice-digital/nds-stacked-nav";
import SiteBreadcrumbs from "@/components/site-breadcrumbs";
import { getSiteNavigation } from "@/lib/site-navigation";

type AboutUsLayoutProps = Readonly<{
  children: React.ReactNode;
  params: Promise<{
    section?: string;
  }>;
}>;

export default async function AboutUsLayout({
  children,
  params,
}: AboutUsLayoutProps) {
  const { section } = await params;
  const navigation = await getSiteNavigation();
  const currentPath = section ? `/about-us/${section}` : navigation.defaultAboutPath;

  return (
    <>
      <SiteBreadcrumbs pageTitlesByPath={navigation.pageTitlesByPath} />
      <div className="page-header">
        <h1 className="page-header__heading">About us</h1>
      </div>

      <div className="about-layout">
        <aside className="about-layout__nav">
          <StackedNav aria-label="About us navigation" label="About us">
            {navigation.aboutLinks.map((page) => (
              <StackedNavLink
                destination={page.href}
                elementType={Link}
                isCurrent={page.href === currentPath}
                key={page.href}
                label={page.label}
                method="href"
              />
            ))}
          </StackedNav>
        </aside>

        <section className="about-layout__content">{children}</section>
      </div>
    </>
  );
}
