"use client";

import Image from "next/image";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import type { TinaMarkdownContent } from "tinacms/dist/rich-text";
import { useTina } from "tinacms/dist/react";

type AboutSectionContentProps = {
  query: string;
  variables: {
    relativePath: string;
  };
  data: {
    aboutSection: {
      heading?: string | null;
      body?: TinaMarkdownContent | TinaMarkdownContent[] | null;
      highlights?: Array<{
        logoHref?: string | null;
        logoSrc?: string | null;
        logoAlt?: string | null;
        logoWidth?: number | null;
        logoHeight?: number | null;
        text?: string | null;
      } | null> | null;
    };
  };
};

export default function AboutSectionContent(props: AboutSectionContentProps) {
  const { data } = useTina(props);
  const section = data.aboutSection;

  return (
    <>
      <h2>{section.heading}</h2>
      {section.body ? <TinaMarkdown content={section.body} /> : null}

      {(section.highlights || []).map((highlight, index) => {
        if (!highlight?.text) return null;
        return (
          <div className="about-highlight" key={`${highlight.logoSrc}-${index}`}>
            {highlight.logoSrc && highlight.logoAlt ? (
              <a
                className="about-highlight__logo-link"
                href={highlight.logoHref || "#"}
              >
                <Image
                  alt={highlight.logoAlt}
                  className="about-highlight__logo"
                  height={highlight.logoHeight || 110}
                  src={highlight.logoSrc}
                  width={highlight.logoWidth || 320}
                />
              </a>
            ) : null}
            <p>{highlight.text}</p>
          </div>
        );
      })}
    </>
  );
}
