export type AboutSection = {
  slug: string;
  navLabel: string;
  heading: string;
};

export const aboutSections: AboutSection[] = [
  {
    slug: "what-is-uk-pharmascan",
    navLabel: "What is UK PharmaScan?",
    heading: "What is UK PharmaScan?",
  },
  {
    slug: "which-horizon-scanning-organisations-have-access",
    navLabel:
      "Which horizon scanning organisations have access to UK PharmaScan?",
    heading:
      "Which horizon scanning organisations have access to UK PharmaScan?",
  },
  {
    slug: "how-is-uk-pharmascan-funded",
    navLabel: "How is UK PharmaScan funded?",
    heading: "How is UK PharmaScan funded?",
  },
  {
    slug: "how-is-uk-pharmascan-managed",
    navLabel: "How is UK PharmaScan managed?",
    heading: "How is UK PharmaScan managed?",
  },
  {
    slug: "who-manages-the-technical-aspects",
    navLabel: "Who manages the technical aspects of UK PharmaScan?",
    heading: "Who manages the technical aspects of UK PharmaScan?",
  },
  {
    slug: "the-2019-voluntary-scheme",
    navLabel: "The 2019 Voluntary Scheme for Branded Medicines Pricing and Access",
    heading:
      "The 2019 Voluntary Scheme for Branded Medicines Pricing and Access between the pharmaceutical industry and UK Government",
  },
];

export const defaultAboutSection = aboutSections[0];

export function getAboutSectionBySlug(slug: string) {
  return aboutSections.find((section) => section.slug === slug);
}
