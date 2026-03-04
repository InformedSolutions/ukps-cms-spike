import Image from "next/image";
import type { FooterContent } from "@/payload/defaultSiteChrome";

type SiteFooterProps = {
  content: FooterContent;
};

export default function SiteFooter({ content }: SiteFooterProps) {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="site-footer__stakeholders">
        <div className="container">
          <div className="site-footer__grid">
            <section>
              <h2 className="site-footer__heading">{content.providedHeading}</h2>
              {content.providedLogoLinkUrl ? (
                <a href={content.providedLogoLinkUrl}>
                  <Image
                    alt={content.providedLogo.alt}
                    className="site-footer__provided-logo"
                    height={content.providedLogo.height}
                    src={content.providedLogo.url}
                    width={content.providedLogo.width}
                  />
                </a>
              ) : (
                <Image
                  alt={content.providedLogo.alt}
                  className="site-footer__provided-logo"
                  height={content.providedLogo.height}
                  src={content.providedLogo.url}
                  width={content.providedLogo.width}
                />
              )}
            </section>

            <section>
              <h2 className="site-footer__heading">{content.associatesHeading}</h2>
              <div className="site-footer__associates-list">
                {content.associates.map((associate) => {
                  const isLarge = associate.image.width >= 350;
                  const image = (
                    <Image
                      alt={associate.image.alt}
                      className="site-footer__associate-logo"
                      height={associate.image.height}
                      src={associate.image.url}
                      width={associate.image.width}
                    />
                  );

                  return (
                    <div
                      className={[
                        "site-footer__associate-item",
                        isLarge ? "site-footer__associate-item--large" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      key={associate.image.url}
                    >
                      {associate.linkUrl ? <a href={associate.linkUrl}>{image}</a> : image}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </div>

      <div className="site-footer__links-wrap">
        <div className="container">
          <ul className="site-footer__links">
            {content.footerLinks.map((link) => (
              <li key={`${link.label}-${link.href}`}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
