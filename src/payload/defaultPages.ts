export type LinkItem = {
  label: string;
  url: string;
};

export type FeatureItem = {
  body: string;
  title: string;
};

export type HeroLayoutBlock = {
  blockType: "hero";
  id?: string;
  asideHeading?: string;
  asideLinks?: LinkItem[];
  intro: string;
  isDark?: boolean;
  title: string;
};

export type TextSectionLayoutBlock = {
  blockType: "textSection";
  id?: string;
  body: string;
  heading: string;
  variant?: "default" | "homeStandard";
};

export type FeatureListLayoutBlock = {
  blockType: "featureList";
  id?: string;
  heading: string;
  items: FeatureItem[];
  links?: LinkItem[];
  videoUrl: string;
};

export type HighlightCardLayoutBlock = {
  blockType: "highlightCard";
  id?: string;
  body: string;
  image: MediaAsset;
  linkUrl: string;
};

export type MediaAsset = {
  alt: string;
  filename?: string;
  height: number;
  id?: number | string;
  url: string;
  width: number;
};

export type SitePageBlock =
  | HeroLayoutBlock
  | TextSectionLayoutBlock
  | FeatureListLayoutBlock
  | HighlightCardLayoutBlock;

export type SitePage = {
  id?: string;
  layout: SitePageBlock[];
  navigationGroup?: string;
  navigationLabel?: string;
  navigationOrder?: number;
  path: string;
  slug: string;
  title: string;
};

export const defaultPages: SitePage[] = [
  {
    layout: [
      {
        asideHeading: "Get started",
        asideLinks: [
          {
            label: "How to register as a pharmaceutical company",
            url: "/howtoregister#registerPharmCompany",
          },
          {
            label: "Further information on UK PharmaScan",
            url: "/about-us",
          },
          {
            label: "Read our information leaflet on UK PharmaScan",
            url: "/resources#resourcesInformationLeaflet",
          },
        ],
        blockType: "hero",
        intro:
          "UK PharmaScan is a database of information on new medicines, indications, and formulations in the pharmaceutical pipeline. It is the primary source of information used by all of the UK's national horizon scanning organisations, NHS England and NHS Improvement to enable early engagement in planning and preparing the NHS for the introduction of new medicines, and to support faster NHS adoption. It is populated by companies on a confidential and secure platform.\n\nEarly engagement and NHS planning have been shown to improve the speed of medicines uptake. By regularly entering comprehensive information on pipeline medicines into UK PharmaScan, product developers ensure the NHS horizon scanning organisations have the information they need.",
        isDark: true,
        title: "What is UK PharmaScan?",
      },
      {
        blockType: "textSection",
        body: "Data entered in UK PharmaScan are only accessible to the manufacturer, NHS England, NHS Improvement and horizon scanning organisations. Robust web security safeguards are in place and all organisations are covered by the confidentiality clauses in their signed User Agreements.",
        heading: "Confidential and secure database",
        variant: "homeStandard",
      },
      {
        blockType: "featureList",
        heading: "Why should pharmaceutical companies use UK PharmaScan?",
        items: [
          {
            body: "The easiest way to communicate with UK horizon scanning organisations.",
            title: "Effective",
          },
          {
            body: "An essential first step to market access for medicines in England, Scotland, Wales and Northern Ireland.",
            title: "Market access",
          },
          {
            body: "Companies make one common submission to multiple organisations.",
            title: "Efficient",
          },
        ],
        links: [
          {
            label: "Read our information leaflet on UK PharmaScan",
            url: "/resources#resourcesInformationLeaflet",
          },
          {
            label: "View our overview presentation (PowerPoint)",
            url: "/content/resources/Overview_Presentation.ppsx",
          },
        ],
        videoUrl: "https://www.youtube.com/embed/kfW7PZmDiFQ?rel=0",
      },
    ],
    path: "/",
    slug: "home",
    title: "Home",
  },
  {
    layout: [
      {
        blockType: "textSection",
        body: "UK PharmaScan is a database of information on new medicines, indications and formulations in the pharmaceutical pipeline. Pharmaceutical companies enter data from 3 years before UK availability or start of phase III clinical trials, whichever is earlier, up until availability in the UK.\n\nNHS England, NHS Improvement and horizon scanning organisations use the data for:\n- pathway and system planning\n- identification of transformative medicines for the Accelerated Access Collaborative\n- development of Health Technology Appraisal schedules by NICE, SMC and AWMSG\n- production of briefings and resources for the NHS in England, Scotland and Wales\n- local planning such as formulary development, service design and budgeting\n- informing national planning and prioritising engagement with companies.",
        heading: "What is UK PharmaScan?",
      },
    ],
    navigationGroup: "about-us",
    navigationLabel: "What is UK PharmaScan?",
    navigationOrder: 1,
    path: "/about-us/what-is-uk-pharmascan",
    slug: "what-is-uk-pharmascan",
    title: "What is UK PharmaScan?",
  },
  {
    layout: [
      {
        blockType: "textSection",
        body: "All of the UK's national horizon scanning organisations, NHS England and NHS Improvement use UK PharmaScan to enable early engagement in planning and preparing the NHS for the introduction of new medicines.",
        heading:
          "Which horizon scanning organisations have access to UK PharmaScan?",
      },
      {
        blockType: "highlightCard",
        body: "Horizon scanning is a vital tool to understand the future healthcare environment and UK PharmaScan is a key source of data to help NHS England and NHS Improvement plan for future healthcare interventions. UK PharmaScan is therefore an essential first step for manufacturers in their market access preparations.",
        image: {
          alt: "NHS England and NHS Improvement logo",
          filename: "nhs_improvement_logo-2x.png",
          height: 110,
          url: "/about-logos/nhs_improvement_logo-2x.png",
          width: 622,
        },
        linkUrl: "https://improvement.nhs.uk/",
      },
      {
        blockType: "highlightCard",
        body: "The NIHR Innovation Observatory (NIHRIO) uses UK PharmaScan to ensure that information on new and repurposed medicines, that are actively being monitored, is up-to-date and reliable. This allows us to produce timely and accurate horizon scanning intelligence to notify NICE and other national organisations to support decision-making and planning for the future.",
        image: {
          alt: "National Institute for Health Research (NIHR) Innovation Observatory logo",
          filename: "nihr_logo-2x.png",
          height: 110,
          url: "/about-logos/nihr_logo-2x.png",
          width: 634,
        },
        linkUrl: "http://www.io.nihr.ac.uk/",
      },
      {
        blockType: "highlightCard",
        body: "NICE uses UK PharmaScan to track licensing information as part of the topic selection, scoping and assessment stages of the Technology Appraisal and Highly Specialised Technologies programmes. This ensures we are able to produce national guidance that enables funding and patient access to medicines within a few months of marketing authorisation.",
        image: {
          alt: "National Institute for Health and Care Excellence logo",
          filename: "nice_logo-2x.png",
          height: 103,
          url: "/about-logos/nice_logo-2x.png",
          width: 998,
        },
        linkUrl: "https://www.nice.org.uk/",
      },
      {
        blockType: "highlightCard",
        body: "UK PharmaScan is our go-to resource for information on UK pipeline products. It is able to provide data for NHS planning purposes that no other resource can.",
        image: {
          alt: "Specialist Pharmacy Service logo",
          filename: "sps_logo-2x.png",
          height: 110,
          url: "/about-logos/sps_logo-2x.png",
          width: 314,
        },
        linkUrl: "https://www.sps.nhs.uk/",
      },
      {
        blockType: "highlightCard",
        body: "UK PharmaScan is a key source of information in the production of our annual horizon scanning report, Forward Look, which informs financial planning for emerging new medicines in all Scotland's Health Boards and National Specialist Services. It also highlights new medicines, indications and formulations for future health technology appraisal in Scotland.",
        image: {
          alt: "Healthcare Improvement Scotland and Scottish Medicines Consortium logo",
          filename: "his_logo-2x.png",
          height: 110,
          url: "/about-logos/his_logo-2x.png",
          width: 554,
        },
        linkUrl: "https://www.scottishmedicines.org.uk/",
      },
      {
        blockType: "highlightCard",
        body: "Information in UK PharmaScan is key in helping us support health boards and trusts across NHS Wales plan for new medicines, indications and formulations, in particular those with significant budgetary and/or service delivery implications.",
        image: {
          alt: "All Wales Therapeutics and Toxicology Centre logo",
          filename: "awttc_logo-2x.png",
          height: 110,
          url: "/about-logos/awttc_logo-2x.png",
          width: 322,
        },
        linkUrl: "https://www.awttc.org/",
      },
    ],
    navigationGroup: "about-us",
    navigationLabel:
      "Which horizon scanning organisations have access to UK PharmaScan?",
    navigationOrder: 2,
    path: "/about-us/which-horizon-scanning-organisations-have-access",
    slug: "which-horizon-scanning-organisations-have-access",
    title: "Which horizon scanning organisations have access to UK PharmaScan?",
  },
  {
    layout: [
      {
        blockType: "textSection",
        body: "NHS England, NHS Improvement and horizon scanning organisations each pay an equal annual fee to cover the costs of maintaining the database and any required future developments. The sponsoring department in government is the Department of Health and Social Care.",
        heading: "How is UK PharmaScan funded?",
      },
    ],
    navigationGroup: "about-us",
    navigationLabel: "How is UK PharmaScan funded?",
    navigationOrder: 3,
    path: "/about-us/how-is-uk-pharmascan-funded",
    slug: "how-is-uk-pharmascan-funded",
    title: "How is UK PharmaScan funded?",
  },
  {
    layout: [
      {
        blockType: "textSection",
        body: "An Oversight and Governance Committee is responsible for:\n- ensuring appropriate governance arrangements are in place and applied\n- developing recommendations for evolution and future developments of the database\n- resolving disputes between any parties engaged with the database.\n\nThe Committee includes representatives from:\n- NHS England and NHS Improvement\n- the horizon scanning organisations\n- pharmaceutical companies\n- the Association of the British Pharmaceutical Industry (ABPI)\n- the NHS\n- the Department of Health and Social Care.\n\nIt also has a lay representative and an independent Chair.\n\nA UK PharmaScan User Group supports the committee by identifying and addressing user issues, making recommendations for technical enhancements, and undertaking communications programmes to optimise pharmaceutical company engagement.",
        heading: "How is UK PharmaScan managed?",
      },
    ],
    navigationGroup: "about-us",
    navigationLabel: "How is UK PharmaScan managed?",
    navigationOrder: 4,
    path: "/about-us/how-is-uk-pharmascan-managed",
    slug: "how-is-uk-pharmascan-managed",
    title: "How is UK PharmaScan managed?",
  },
  {
    layout: [
      {
        blockType: "textSection",
        body: "Technical management of UK PharmaScan is the responsibility of NICE commissioned by the Department of Health and Social Care for the website development and maintenance. NICE reports to the UK PharmaScan Oversight and Governance Committee and is an active member of the UK PharmaScan User Group.",
        heading: "Who manages the technical aspects of UK PharmaScan?",
      },
    ],
    navigationGroup: "about-us",
    navigationLabel: "Who manages the technical aspects of UK PharmaScan?",
    navigationOrder: 5,
    path: "/about-us/who-manages-the-technical-aspects",
    slug: "who-manages-the-technical-aspects",
    title: "Who manages the technical aspects of UK PharmaScan?",
  },
  {
    layout: [
      {
        blockType: "textSection",
        body: "The importance of timely and accurate information is reinforced in the 2019 Voluntary Scheme for Branded Medicines Pricing and Access. It restates the shared ambition that the NHS must have complete and accurate information about products coming through the pipeline. Pharmaceutical companies are required to provide timely, accurate and comprehensive information on products, indications and formulations in development.",
        heading:
          "The 2019 Voluntary Scheme for Branded Medicines Pricing and Access between the pharmaceutical industry and UK Government",
      },
    ],
    navigationGroup: "about-us",
    navigationLabel:
      "The 2019 Voluntary Scheme for Branded Medicines Pricing and Access",
    navigationOrder: 6,
    path: "/about-us/the-2019-voluntary-scheme",
    slug: "the-2019-voluntary-scheme",
    title:
      "The 2019 Voluntary Scheme for Branded Medicines Pricing and Access",
  },
];

export const defaultAboutPath =
  defaultPages.find((page) => page.navigationGroup === "about-us")?.path ??
  "/about-us/what-is-uk-pharmascan";
