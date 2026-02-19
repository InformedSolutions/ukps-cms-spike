import Image from "next/image";
import { notFound } from "next/navigation";
import { getAboutSectionBySlug } from "../about-sections";

type AboutSubPageProps = {
  params: Promise<{ section: string }>;
};

export default async function AboutSubPage({ params }: AboutSubPageProps) {
  const { section } = await params;
  const sectionData = getAboutSectionBySlug(section);

  if (!sectionData) {
    notFound();
  }

  switch (section) {
    case "what-is-uk-pharmascan":
      return (
        <>
          <h2>{sectionData.heading}</h2>
          <p>
            UK PharmaScan is a database of information on new medicines,
            indications and formulations in the pharmaceutical pipeline.
            Pharmaceutical companies enter data from 3 years before UK
            availability or start of phase III clinical trials (whichever is
            earlier) up until availability in the UK. NHS England, NHS
            Improvement and horizon scanning organisations use the data for:
          </p>
          <ul>
            <li>pathway and system planning</li>
            <li>
              identification of transformative medicines for the Accelerated
              Access Collaborative
            </li>
            <li>
              development of Health Technology Appraisal (HTA) schedules by
              NICE, SMC and AWMSG
            </li>
            <li>
              production of briefings and resources for the NHS in England,
              Scotland and Wales
            </li>
            <li>
              local planning such as formulary development, service design and
              budgeting
            </li>
            <li>
              informing national planning and prioritising engagement with
              companies.
            </li>
          </ul>
        </>
      );

    case "which-horizon-scanning-organisations-have-access":
      return (
        <>
          <h2>{sectionData.heading}</h2>
          <p>
            All of the UK&apos;s national horizon scanning organisations, NHS
            England and NHS Improvement use UK PharmaScan to enable early
            engagement in planning and preparing the NHS for the introduction
            of new medicines.
          </p>

          <div className="about-highlight">
            <a
              className="about-highlight__logo-link"
              href="https://improvement.nhs.uk/"
            >
              <Image
                alt="NHS England and NHS Improvement logo"
                className="about-highlight__logo"
                height={110}
                src="/about-logos/nhs_improvement_logo-2x.png"
                width={622}
              />
            </a>
            <p>
              Horizon scanning is a vital tool to understand the future
              healthcare environment and UK PharmaScan is a key source of data
              to help NHS England and NHS Improvement plan for future healthcare
              interventions. UK PharmaScan is therefore an essential first step
              for manufacturers in their market access preparations.
            </p>
          </div>

          <div className="about-highlight">
            <a
              className="about-highlight__logo-link"
              href="http://www.io.nihr.ac.uk/"
            >
              <Image
                alt="National Institute for Health Research (NIHR) Innovation Observatory logo"
                className="about-highlight__logo"
                height={110}
                src="/about-logos/nihr_logo-2x.png"
                width={634}
              />
            </a>
            <p>
              The NIHR Innovation Observatory (NIHRIO) uses UK PharmaScan to
              ensure that information on new and repurposed medicines, that are
              actively being monitored, is up-to-date and reliable. This allows
              us to produce timely and accurate horizon scanning intelligence to
              notify NICE and other national organisations to support
              decision-making and planning for the future.
            </p>
          </div>

          <div className="about-highlight">
            <a className="about-highlight__logo-link" href="https://www.nice.org.uk/">
              <Image
                alt="National Institute for Health and Care Excellence logo"
                className="about-highlight__logo"
                height={103}
                src="/about-logos/nice_logo-2x.png"
                width={998}
              />
            </a>
            <p>
              NICE uses UK PharmaScan to track licensing information as part of
              the topic selection, scoping and assessment stages of the
              Technology Appraisal and Highly Specialised Technologies
              programmes. This ensures we are able to produce national guidance
              that enables funding and patient access to medicines within a few
              months of marketing authorisation.
            </p>
          </div>

          <div className="about-highlight">
            <a className="about-highlight__logo-link" href="https://www.sps.nhs.uk/">
              <Image
                alt="Specialist Pharmacy Service logo"
                className="about-highlight__logo"
                height={110}
                src="/about-logos/sps_logo-2x.png"
                width={314}
              />
            </a>
            <p>
              UK PharmaScan is our go-to resource for information on UK pipeline
              products. It is able to provide data for NHS planning purposes
              that no other resource can.
            </p>
          </div>

          <div className="about-highlight">
            <a
              className="about-highlight__logo-link"
              href="https://www.scottishmedicines.org.uk/"
            >
              <Image
                alt="Healthcare Improvement Scotland and Scottish Medicines Consortium logo"
                className="about-highlight__logo"
                height={110}
                src="/about-logos/his_logo-2x.png"
                width={554}
              />
            </a>
            <p>
              UK PharmaScan is a key source of information in the production of
              our annual horizon scanning report, Forward Look, which informs
              financial planning for emerging new medicines in all Scotland&apos;s
              Health Boards and National Specialist Services. It also highlights
              new medicines, indications and formulations for future health
              technology appraisal in Scotland.
            </p>
          </div>

          <div className="about-highlight">
            <a className="about-highlight__logo-link" href="https://www.awttc.org/">
              <Image
                alt="All Wales Therapeutics and Toxicology Centre logo"
                className="about-highlight__logo"
                height={110}
                src="/about-logos/awttc_logo-2x.png"
                width={322}
              />
            </a>
            <p>
              Information in UK PharmaScan is key in helping us support health
              boards and trusts across NHS Wales plan for new medicines,
              indications and formulations, in particular those with significant
              budgetary and/or service delivery implications.
            </p>
          </div>
        </>
      );

    case "how-is-uk-pharmascan-funded":
      return (
        <>
          <h2>{sectionData.heading}</h2>
          <p>
            NHS England, NHS Improvement and horizon scanning organisations each
            pay an equal annual fee to cover the costs of maintaining the
            database and any required future developments. The sponsoring
            department in government is the Department of Health and Social
            Care.
          </p>
        </>
      );

    case "how-is-uk-pharmascan-managed":
      return (
        <>
          <h2>{sectionData.heading}</h2>
          <p>An Oversight and Governance Committee is responsible for:</p>
          <ul>
            <li>
              ensuring appropriate governance arrangements are in place and
              applied
            </li>
            <li>
              developing recommendations for evolution and future developments
              of the database
            </li>
            <li>
              resolving disputes between any parties engaged with the database.
            </li>
          </ul>
          <p>The Committee includes representatives from:</p>
          <ul>
            <li>NHS England and NHS Improvement</li>
            <li>the horizon scanning organisations</li>
            <li>pharmaceutical companies</li>
            <li>the Association of the British Pharmaceutical Industry (ABPI)</li>
            <li>the NHS</li>
            <li>the Department of Health and Social Care.</li>
          </ul>
          <p>It also has a lay representative and an independent Chair.</p>
          <p>
            A UK PharmaScan User Group supports the committee by identifying and
            addressing user issues, making recommendations for technical
            enhancements, and undertaking communications programmes to optimise
            pharmaceutical company engagement.
          </p>
        </>
      );

    case "who-manages-the-technical-aspects":
      return (
        <>
          <h2>{sectionData.heading}</h2>
          <p>
            Technical management of UK PharmaScan is the responsibility of NICE
            commissioned by the Department of Health and Social Care for the
            website development and maintenance. NICE reports to the UK
            PharmaScan Oversight and Governance Committee and is an active
            member of the UK PharmaScan User Group.
          </p>
        </>
      );

    case "the-2019-voluntary-scheme":
      return (
        <>
          <h2>{sectionData.heading}</h2>
          <p>
            The importance of timely and accurate information is reinforced in
            the{" "}
            <a href="https://www.gov.uk/government/publications/voluntary-scheme-for-branded-medicines-pricing-and-access">
              2019 Voluntary Scheme
            </a>{" "}
            which restates the shared ambition that the NHS must have complete
            and accurate information about products coming through the pipeline
            (paragraphs 3.4-3.9). Pharmaceutical companies are required to
            provide timely, accurate and comprehensive information on products,
            indications and formulations in development.
          </p>
        </>
      );

    default:
      notFound();
  }
}

export async function generateStaticParams() {
  return [
    { section: "what-is-uk-pharmascan" },
    { section: "which-horizon-scanning-organisations-have-access" },
    { section: "how-is-uk-pharmascan-funded" },
    { section: "how-is-uk-pharmascan-managed" },
    { section: "who-manages-the-technical-aspects" },
    { section: "the-2019-voluntary-scheme" },
  ];
}
