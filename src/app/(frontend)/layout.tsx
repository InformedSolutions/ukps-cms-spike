import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { getFooterContent, getHeaderContent } from "@/lib/site-chrome";
import "../globals.scss";

export const metadata: Metadata = {
  title: "UK PharmaScan",
  description:
    "UK PharmaScan prototype built with Next.js and NICE design system.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [headerContent, footerContent] = await Promise.all([
    getHeaderContent(),
    getFooterContent(),
  ]);

  return (
    <html lang="en">
      <body>
        <SiteHeader content={headerContent} />
        <main className="site-main">
          <div className="container">{children}</div>
        </main>
        <SiteFooter content={footerContent} />
      </body>
    </html>
  );
}
