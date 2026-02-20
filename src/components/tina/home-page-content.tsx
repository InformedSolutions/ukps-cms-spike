"use client";

import { Hero } from "@nice-digital/nds-hero";
import { useTina } from "tinacms/dist/react";

type HomePageContentProps = {
  query: string;
  variables: {
    relativePath: string;
  };
  data: {
    homePage: {
      heroTitle?: string | null;
      heroIntro?: string | null;
      getStartedLinks?: Array<{
        label?: string | null;
        url?: string | null;
      } | null> | null;
      confidentialHeading?: string | null;
      confidentialText?: string | null;
      whyHeading?: string | null;
      whyItems?: Array<{
        title?: string | null;
        text?: string | null;
        links?: Array<{
          label?: string | null;
          url?: string | null;
        } | null> | null;
      } | null> | null;
      videoUrl?: string | null;
    };
  };
};

export default function HomePageContent(props: HomePageContentProps) {
  const { data } = useTina(props);
  const page = data.homePage;
  const intro = (page.heroIntro || "").split("\n\n").filter(Boolean);

  return (
    <>
      <Hero
        className="home-hero"
        isDark
        title={page.heroTitle || "What is UK PharmaScan?"}
        intro={
          <>
            {intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </>
        }
        actions={
          <aside className="home-hero__get-started" aria-label="Get started">
            <h2 className="h4">Get started</h2>
            <ul>
              {(page.getStartedLinks || []).map((link) => {
                if (!link?.label || !link.url) return null;
                return (
                  <li key={`${link.label}-${link.url}`}>
                    <a href={link.url}>{link.label}</a>
                  </li>
                );
              })}
            </ul>
          </aside>
        }
      />

      <section
        className="content-block home-standard thin-border--bottom pb--c"
        aria-labelledby="confidential-heading"
      >
        <h2 id="confidential-heading">{page.confidentialHeading}</h2>
        {(page.confidentialText || "")
          .split("\n\n")
          .filter(Boolean)
          .map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
      </section>

      <section className="content-block home-why" aria-labelledby="why-heading">
        <h2 id="why-heading">{page.whyHeading}</h2>
        <div className="home-why__grid">
          <div className="home-why__copy">
            {(page.whyItems || []).map((item) => (
              <div key={item?.title || ""}>
                {item?.title ? <h3>{item.title}</h3> : null}
                {item?.text ? <p>{item.text}</p> : null}
                {(item?.links || []).length > 0 ? (
                  <p>
                    {(item?.links || []).map((link) => {
                      if (!link?.label || !link.url) return null;
                      return (
                        <span key={`${link.label}-${link.url}`}>
                          <a href={link.url}>{link.label}</a>
                          <br />
                        </span>
                      );
                    })}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
          <div className="home-why__video-wrap">
            <div className="home-video">
              <iframe
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                src={page.videoUrl || ""}
                title="UK PharmaScan overview video"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
