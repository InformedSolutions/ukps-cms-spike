import type { Block } from "payload";

export const TextSectionBlock: Block = {
  slug: "textSection",
  fields: [
    {
      name: "heading",
      type: "text",
      required: true,
    },
    {
      name: "body",
      type: "textarea",
      required: true,
    },
    {
      name: "variant",
      type: "select",
      defaultValue: "default",
      options: [
        {
          label: "Default",
          value: "default",
        },
        {
          label: "Home Standard",
          value: "homeStandard",
        },
      ],
    },
  ],
  interfaceName: "TextSectionBlock",
  labels: {
    plural: "Text Section Blocks",
    singular: "Text Section Block",
  },
};
