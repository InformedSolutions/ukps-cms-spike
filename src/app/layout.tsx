import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import SiteBreadcrumbs from "@/components/site-breadcrumbs";
import SiteFooter from "@/components/site-footer";
import "./globals.scss";

export const metadata: Metadata = {
  title: "UK PharmaScan",
  description:
    "UK PharmaScan prototype built with Next.js and NICE design system.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main className="site-main">
          <div className="container">
            <SiteBreadcrumbs />
            {children}
          </div>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
