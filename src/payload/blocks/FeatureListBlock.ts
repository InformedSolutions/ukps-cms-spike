import type { Block } from "payload";

export const FeatureListBlock: Block = {
  slug: "featureList",
  fields: [
    {
      name: "heading",
      type: "text",
      required: true,
    },
    {
      name: "items",
      type: "array",
      fields: [
        {
          name: "title",
          type: "text",
          required: true,
        },
        {
          name: "body",
          type: "textarea",
          required: true,
        },
      ],
      required: true,
    },
    {
      name: "links",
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
    {
      name: "videoUrl",
      type: "text",
      required: true,
    },
  ],
  interfaceName: "FeatureListBlock",
  labels: {
    plural: "Feature List Blocks",
    singular: "Feature List Block",
  },
};
