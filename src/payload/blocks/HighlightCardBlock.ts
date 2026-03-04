import type { Block } from "payload";

export const HighlightCardBlock: Block = {
  slug: "highlightCard",
  fields: [
    {
      name: "linkUrl",
      type: "text",
      required: true,
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      required: true,
    },
    {
      name: "body",
      type: "textarea",
      required: true,
    },
  ],
  interfaceName: "HighlightCardBlock",
  labels: {
    plural: "Highlight Card Blocks",
    singular: "Highlight Card Block",
  },
};
