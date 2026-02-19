import Image from "next/image";

export default function SiteFooter() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="site-footer__stakeholders">
        <div className="container">
          <div className="site-footer__grid">
            <section>
              <h2 className="site-footer__heading">Provided by</h2>
              <Image
                alt="National Institute for Health and Care Excellence logo"
                className="site-footer__provided-logo"
                height={52}
                src="/footer-nice-logo.png"
                width={500}
              />
            </section>

            <section>
              <h2 className="site-footer__heading">In association with</h2>
              <div className="site-footer__associates-list">
                <div className="site-footer__associate-item">
                  <Image
                    alt="Association of the British Pharmaceutical Industry logo"
                    className="site-footer__associate-logo"
                    height={139}
                    src="/footer-abpi-logo.png"
                    width={154}
                  />
                </div>
                <div className="site-footer__associate-item">
                  <Image
                    alt="Department of Health logo"
                    className="site-footer__associate-logo"
                    height={501}
                    src="/footer-doh-logo.png"
                    width={620}
                  />
                </div>
                <div className="site-footer__associate-item">
                  <Image
                    alt="Welsh Government logo"
                    className="site-footer__associate-logo"
                    height={228}
                    src="/footer-wag-logo.png"
                    width={239}
                  />
                </div>
                <div className="site-footer__associate-item site-footer__associate-item--large">
                  <Image
                    alt="Scottish Government logo"
                    className="site-footer__associate-logo"
                    height={67}
                    src="/footer-sg-logo.png"
                    width={357}
                  />
                </div>
                <div className="site-footer__associate-item">
                  <Image
                    alt="Northern Ireland Department of Health logo"
                    className="site-footer__associate-logo"
                    height={642}
                    src="/footer-ni-doh-logo.png"
                    width={1704}
                  />
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <div className="site-footer__links-wrap">
        <div className="container">
          <ul className="site-footer__links">
            <li>
              <a href="https://www.ukpharmascan.org.uk/tsandcs">
                Terms and conditions
              </a>
            </li>
            <li>
              <a href="https://www.ukpharmascan.org.uk/accessibility">
                Accessibility
              </a>
            </li>
            <li>
              <a href="https://www.ukpharmascan.org.uk/contactus">Contact us</a>
            </li>
            <li>
              <a href="https://www.nice.org.uk/cookies">Cookies</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
