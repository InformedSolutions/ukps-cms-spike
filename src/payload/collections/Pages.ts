import type { CollectionConfig, PayloadRequest } from "payload";
import { slugField } from "payload";
import { publishedOrAuthenticated } from "@/payload/access/publishedOrAuthenticated";
import { FeatureListBlock } from "@/payload/blocks/FeatureListBlock";
import { revalidateDelete, revalidatePage } from "@/payload/collections/hooks/revalidatePage";
import { HeroBlock } from "@/payload/blocks/HeroBlock";
import { HighlightCardBlock } from "@/payload/blocks/HighlightCardBlock";
import { TextSectionBlock } from "@/payload/blocks/TextSectionBlock";
import { generatePreviewPath } from "@/payload/utilities/generatePreviewPath";

function joinPath(parentPath: string, slug: string) {
  if (parentPath === "/") {
    return `/${slug}`;
  }

  return `${parentPath.replace(/\/$/, "")}/${slug}`;
}

function buildPath(slug: string, navigationGroup?: string | null) {
  if (navigationGroup) {
    return `/${navigationGroup}/${slug}`;
  }

  return `/${slug}`;
}

async function resolveParentPath(args: {
  originalDoc?: Record<string, unknown> | null;
  parentPage: number | string | { path?: string } | null;
  req: PayloadRequest;
}) {
  const { originalDoc, parentPage, req } = args;

  if (parentPage && typeof parentPage === "object" && typeof parentPage.path === "string") {
    return parentPage.path;
  }

  const parentID =
    typeof parentPage === "number" || typeof parentPage === "string"
      ? parentPage
      : typeof originalDoc?.parentPage === "number" || typeof originalDoc?.parentPage === "string"
        ? originalDoc.parentPage
        : null;

  if (parentID === null) {
    return null;
  }

  try {
    const parent = (await req.payload.findByID({
      collection: "pages",
      depth: 0,
      id: parentID,
      overrideAccess: true,
      showHiddenFields: true,
    })) as { path?: unknown };

    return typeof parent?.path === "string" ? parent.path : null;
  } catch {
    return null;
  }
}

export const Pages: CollectionConfig = {
  slug: "pages",
  access: {
    read: publishedOrAuthenticated,
  },
  admin: {
    defaultColumns: ["title", "path", "navigationGroup", "updatedAt"],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          path: typeof data?.path === "string" ? data.path : null,
          reqOrigin: req.headers.get("origin"),
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        path: typeof data?.path === "string" ? data.path : null,
        reqOrigin: req.headers.get("origin"),
      }),
    useAsTitle: "title",
  },
  defaultPopulate: {
    path: true,
    slug: true,
    title: true,
  },
  hooks: {
    afterChange: [revalidatePage],
    afterDelete: [revalidateDelete],
    beforeChange: [
      async ({ data, originalDoc, req }) => {
        if (!data || typeof data !== "object") {
          return data;
        }

        const slug =
          typeof data.slug === "string"
            ? data.slug
            : typeof originalDoc?.slug === "string"
              ? originalDoc.slug
              : "";
        const navigationGroup =
          typeof data.navigationGroup === "string"
            ? data.navigationGroup
            : typeof originalDoc?.navigationGroup === "string"
              ? originalDoc.navigationGroup
              : null;
        const parentPath = await resolveParentPath({
          originalDoc: originalDoc as Record<string, unknown> | null | undefined,
          parentPage:
            typeof data.parentPage === "number" ||
            typeof data.parentPage === "string" ||
            (data.parentPage && typeof data.parentPage === "object")
              ? (data.parentPage as number | string | { path?: string })
              : null,
          req,
        });

        if (slug) {
          data.path = parentPath
            ? joinPath(parentPath, slug)
            : buildPath(slug, navigationGroup);
        }

        return data;
      },
    ],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Content",
          fields: [
            {
              name: "layout",
              type: "blocks",
              blocks: [
                HeroBlock,
                TextSectionBlock,
                FeatureListBlock,
                HighlightCardBlock,
              ],
              required: true,
            },
          ],
        },
        {
          label: "Meta",
          fields: [
            {
              name: "path",
              type: "text",
              admin: {
                description: "Auto-generated from the slug and navigation group.",
                readOnly: true,
              },
              required: true,
              unique: true,
            },
            {
              name: "parentPage",
              type: "relationship",
              relationTo: "pages",
              admin: {
                description: "Optional parent page. When set, the path is nested under the parent.",
              },
              filterOptions: ({ id }) => {
                if (!id) {
                  return true;
                }

                return {
                  id: {
                    not_equals: id,
                  },
                };
              },
            },
            {
              name: "navigationGroup",
              type: "select",
              options: [
                {
                  label: "About Us",
                  value: "about-us",
                },
              ],
            },
            {
              name: "navigationLabel",
              type: "text",
              admin: {
                condition: (_, siblingData) => Boolean(siblingData.navigationGroup),
              },
            },
            {
              name: "navigationOrder",
              type: "number",
              defaultValue: 0,
              admin: {
                condition: (_, siblingData) => Boolean(siblingData.navigationGroup),
              },
            },
          ],
        },
      ],
    },
    slugField({
      position: "sidebar",
    }),
  ],
  labels: {
    plural: "Pages",
    singular: "Page",
  },
  versions: {
    drafts: {
      autosave: {
        interval: 800,
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
};
