import type { GlobalConfig } from "payload";
import { link } from "@/payload/fields/link";
import { revalidateHeader } from "@/payload/globals/hooks/revalidateHeader";

export const Header: GlobalConfig = {
  slug: "header",
  access: {
    read: () => true,
  },
  admin: {
    group: "Site chrome",
  },
  fields: [
    {
      name: "logo",
      type: "upload",
      relationTo: "media",
      required: true,
    },
    {
      name: "navigation",
      type: "array",
      fields: [link()],
      labels: {
        plural: "Navigation links",
        singular: "Navigation link",
      },
    },
    link({
      label: "CTA",
      name: "cta",
    }),
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
  label: "Header",
};
