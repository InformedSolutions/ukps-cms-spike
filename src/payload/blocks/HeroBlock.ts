import type { Block } from "payload";

export const HeroBlock: Block = {
  slug: "hero",
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "intro",
      type: "textarea",
      required: true,
    },
    {
      name: "isDark",
      type: "checkbox",
      defaultValue: true,
    },
    {
      name: "asideHeading",
      type: "text",
      defaultValue: "Get started",
    },
    {
      name: "asideLinks",
      type: "array",
      fields: [
        {
          name: "label",
          type: "text",
          required: true,
        },
        {
          name: "url",
          type: "text",
          required: true,
        },
      ],
    },
  ],
  interfaceName: "HeroBlock",
  labels: {
    plural: "Hero Blocks",
    singular: "Hero Block",
  },
};
