import type { Field } from "payload";

type LinkFieldArgs = {
  label?: string;
  name?: string;
};

export function link({ label = "Link", name = "link" }: LinkFieldArgs = {}): Field {
  return {
    name,
    type: "group",
    label,
    admin: {
      hideGutter: true,
    },
    fields: [
      {
        type: "row",
        fields: [
          {
            name: "type",
            type: "radio",
            admin: {
              layout: "horizontal",
              width: "50%",
            },
            defaultValue: "reference",
            options: [
              {
                label: "Existing page",
                value: "reference",
              },
              {
                label: "Custom URL",
                value: "custom",
              },
            ],
            required: true,
          },
          {
            name: "label",
            type: "text",
            admin: {
              width: "50%",
            },
            required: true,
          },
        ],
      },
      {
        type: "row",
        fields: [
          {
            name: "page",
            type: "relationship",
            relationTo: "pages",
            admin: {
              condition: (_, siblingData) => siblingData?.type === "reference",
              width: "50%",
            },
            required: true,
          },
          {
            name: "url",
            type: "text",
            admin: {
              condition: (_, siblingData) => siblingData?.type === "custom",
              width: "50%",
            },
            required: true,
          },
        ],
      },
      {
        name: "newTab",
        type: "checkbox",
        admin: {
          description: "Open this link in a new tab.",
        },
      },
    ],
  };
}
