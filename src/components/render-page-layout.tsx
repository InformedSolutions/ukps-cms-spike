import Image from "next/image";
import { Hero } from "@nice-digital/nds-hero";
import PlainTextContent from "@/components/plain-text-content";
import type { SitePageBlock } from "@/payload/defaultPages";

type RenderPageLayoutProps = {
  blocks: SitePageBlock[];
};

export default function RenderPageLayout({ blocks }: RenderPageLayoutProps) {
  return blocks.map((block, index) => {
    const key = block.id ?? `${block.blockType}-${index}`;

    switch (block.blockType) {
      case "hero":
        return (
          <Hero
            actions={
              block.asideLinks?.length ? (
                <aside className="home-hero__get-started" aria-label="Get started">
                  <h2 className="h4">{block.asideHeading || "Get started"}</h2>
                  <ul>
                    {block.asideLinks.map((link) => (
                      <li key={`${link.label}-${link.url}`}>
                        <a href={link.url}>{link.label}</a>
                      </li>
                    ))}
                  </ul>
                </aside>
              ) : null
            }
            className="home-hero"
            intro={<PlainTextContent text={block.intro} />}
            isDark={block.isDark !== false}
            key={key}
            title={block.title}
          />
        );

      case "textSection":
        return (
          <section
            aria-labelledby={`${key}-heading`}
            className={
              block.variant === "homeStandard"
                ? "content-block home-standard thin-border--bottom pb--c"
                : "content-block"
            }
            key={key}
          >
            <h2 id={`${key}-heading`}>{block.heading}</h2>
            <PlainTextContent text={block.body} />
          </section>
        );

      case "featureList":
        return (
          <section className="content-block home-why" aria-labelledby={`${key}-heading`} key={key}>
            <h2 id={`${key}-heading`}>{block.heading}</h2>
            <div className="home-why__grid">
              <div className="home-why__copy">
                {block.items.map((item) => (
                  <div key={item.title}>
                    <h3>{item.title}</h3>
                    <PlainTextContent text={item.body} />
                  </div>
                ))}
                {block.links?.length ? (
                  <p>
                    {block.links.map((link, linkIndex) => (
                      <span key={`${link.label}-${link.url}`}>
                        {linkIndex > 0 ? <br /> : null}
                        <a href={link.url}>{link.label}</a>
                      </span>
                    ))}
                  </p>
                ) : null}
              </div>
              <div className="home-why__video-wrap">
                <div className="home-video">
                  <iframe
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    src={block.videoUrl}
                    title={`${block.heading} video`}
                  />
                </div>
              </div>
            </div>
          </section>
        );

      case "highlightCard":
        return (
          <div className="about-highlight" key={key}>
            <a className="about-highlight__logo-link" href={block.linkUrl}>
              <Image
                alt={block.image.alt}
                className="about-highlight__logo"
                height={block.image.height}
                src={block.image.url}
                width={block.image.width}
              />
            </a>
            <PlainTextContent text={block.body} />
          </div>
        );

      default:
        return null;
    }
  });
}
