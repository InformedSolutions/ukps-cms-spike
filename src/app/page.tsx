import { Hero } from "@nice-digital/nds-hero";

export default function HomePage() {
  return (
    <>
      <Hero
        className="home-hero"
        isDark
        title="What is UK PharmaScan?"
        intro={
          <>
            UK PharmaScan is a database of information on new medicines,
            indications, and formulations in the pharmaceutical pipeline. It is
            the primary source of information used by all of the UK&apos;s
            national horizon scanning organisations, NHS England and NHS
            Improvement to enable early engagement in planning and preparing the
            NHS for the introduction of new medicines, and to support faster NHS
            adoption. It is populated by companies on a confidential and secure
            platform.
            <br />
            <br />
            Early engagement and NHS planning have been shown to improve the
            speed of medicines uptake. By regularly entering comprehensive
            information on pipeline medicines into UK PharmaScan, product
            developers ensure the NHS horizon scanning organisations have the
            information they need.
            <br />
          </>
        }
        actions={
          <aside className="home-hero__get-started" aria-label="Get started">
            <h2 className="h4">Get started</h2>
            <ul>
              <li>
                <a href="/howtoregister#registerPharmCompany">
                  How to register as a pharmaceutical company
                </a>
              </li>
              <li>
                <a href="/about">Further information on UK PharmaScan</a>
              </li>
              <li>
                <a href="/resources#resourcesInformationLeaflet">
                  Read our information leaflet on UK PharmaScan
                </a>
              </li>
            </ul>
          </aside>
        }
      />

      <section
        className="content-block home-standard thin-border--bottom pb--c"
        aria-labelledby="confidential-heading"
      >
        <h2 id="confidential-heading">Confidential and secure database</h2>
        <p>
          Data entered in UK PharmaScan are{" "}
          <strong>
            only accessible to the manufacturer, NHS England, NHS Improvement
            and horizon scanning organisations
          </strong>
          . Robust web security safeguards are in place and all organisations
          are covered by the confidentiality clauses in their signed{" "}
          <a href="/resources#resourcesUserAgreements">User Agreements</a>.
        </p>
      </section>

      <section className="content-block home-why" aria-labelledby="why-heading">
        <h2 id="why-heading">
          Why should pharmaceutical companies use UK PharmaScan?
        </h2>
        <div className="home-why__grid">
          <div className="home-why__copy">
            <h3>Effective</h3>
            <p>
              The <strong>easiest</strong> way to communicate with UK horizon
              scanning organisations.
            </p>

            <h3>Market access</h3>
            <p>
              An essential first step to market access for medicines in England,
              Scotland, Wales and Northern Ireland.
            </p>
            <p>
              <a href="/resources#resourcesInformationLeaflet">
                Read our information leaflet on UK PharmaScan
              </a>
              <br />
              <a href="/content/resources/Overview_Presentation.ppsx">
                View our overview presentation (PowerPoint)
              </a>
            </p>

            <h3>Efficient</h3>
            <p>
              Companies make one common submission to multiple organisations.
            </p>
          </div>
          <div className="home-why__video-wrap">
            <div className="home-video">
              <iframe
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                src="https://www.youtube.com/embed/kfW7PZmDiFQ?rel=0"
                title="UK PharmaScan overview video"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
