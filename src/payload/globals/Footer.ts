import type { GlobalConfig } from "payload";
import { revalidateFooter } from "@/payload/globals/hooks/revalidateFooter";

export const Footer: GlobalConfig = {
  slug: "footer",
  access: {
    read: () => true,
  },
  admin: {
    group: "Site chrome",
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Stakeholders",
          fields: [
            {
              name: "providedHeading",
              type: "text",
              required: true,
            },
            {
              name: "providedLogo",
              type: "upload",
              relationTo: "media",
              required: true,
            },
            {
              name: "providedLogoLinkUrl",
              type: "text",
            },
            {
              name: "associatesHeading",
              type: "text",
              required: true,
            },
            {
              name: "associates",
              type: "array",
              fields: [
                {
                  name: "image",
                  type: "upload",
                  relationTo: "media",
                  required: true,
                },
                {
                  name: "linkUrl",
                  type: "text",
                },
              ],
              labels: {
                plural: "Associate logos",
                singular: "Associate logo",
              },
            },
          ],
        },
        {
          label: "Links",
          fields: [
            {
              name: "footerLinks",
              type: "array",
              fields: [
                {
                  name: "label",
                  type: "text",
                  required: true,
                },
                {
                  name: "href",
                  type: "text",
                  required: true,
                },
              ],
              labels: {
                plural: "Footer links",
                singular: "Footer link",
              },
            },
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
  label: "Footer",
};
