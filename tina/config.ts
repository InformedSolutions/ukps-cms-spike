import { defineConfig } from "tinacms";

// Your hosting provider likely exposes this as an environment variable
const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,

  // Get this from tina.io
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  // Get this from tina.io
  token: process.env.TINA_TOKEN,

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "",
      publicFolder: "public",
    },
  },
  // See docs on content modeling for more info on how to setup new content models: https://tina.io/docs/r/content-modelling-collections/
  schema: {
    collections: [
      {
        name: "homePage",
        label: "Home Page",
        path: "content/pages",
        match: {
          include: "home",
        },
        fields: [
          {
            type: "string",
            name: "heroTitle",
            label: "Hero title",
            isTitle: true,
            required: true,
          },
          {
            type: "string",
            name: "heroIntro",
            label: "Hero intro",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "object",
            name: "getStartedLinks",
            label: "Get started links",
            list: true,
            fields: [
              {
                type: "string",
                name: "label",
                label: "Label",
                required: true,
              },
              {
                type: "string",
                name: "url",
                label: "URL",
                required: true,
              },
            ],
          },
          {
            type: "string",
            name: "confidentialHeading",
            label: "Confidential section heading",
          },
          {
            type: "string",
            name: "confidentialText",
            label: "Confidential section text",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "whyHeading",
            label: "Why section heading",
          },
          {
            type: "object",
            name: "whyItems",
            label: "Why items",
            list: true,
            fields: [
              {
                type: "string",
                name: "title",
                label: "Title",
                required: true,
              },
              {
                type: "string",
                name: "text",
                label: "Text",
                ui: {
                  component: "textarea",
                },
              },
              {
                type: "object",
                name: "links",
                label: "Links",
                list: true,
                fields: [
                  {
                    type: "string",
                    name: "label",
                    label: "Label",
                    required: true,
                  },
                  {
                    type: "string",
                    name: "url",
                    label: "URL",
                    required: true,
                  },
                ],
              },
            ],
          },
          {
            type: "string",
            name: "videoUrl",
            label: "Video URL",
          },
        ],
        ui: {
          router: () => `/`,
        },
      },
      {
        name: "aboutSection",
        label: "About section",
        path: "content/about-us",
        fields: [
          {
            type: "number",
            name: "order",
            label: "Navigation order",
            required: true,
          },
          {
            type: "string",
            name: "navLabel",
            label: "Navigation label",
            required: true,
          },
          {
            type: "string",
            name: "heading",
            label: "Page heading",
            required: true,
          },
          {
            type: "object",
            name: "highlights",
            label: "Highlight blocks",
            list: true,
            fields: [
              {
                type: "string",
                name: "logoHref",
                label: "Logo link URL",
              },
              {
                type: "string",
                name: "logoSrc",
                label: "Logo image src",
              },
              {
                type: "string",
                name: "logoAlt",
                label: "Logo alt text",
              },
              {
                type: "number",
                name: "logoWidth",
                label: "Logo width",
              },
              {
                type: "number",
                name: "logoHeight",
                label: "Logo height",
              },
              {
                type: "string",
                name: "text",
                label: "Highlight text",
                ui: {
                  component: "textarea",
                },
              },
            ],
          },
          {
            type: "rich-text",
            name: "body",
            label: "Body",
            isBody: true,
          },
        ],
        ui: {
          router: ({ document }) => `/about-us/${document._sys.filename}`,
        },
      },
    ],
  },
});
