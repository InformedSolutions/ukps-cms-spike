import path from "node:path";
import { fileURLToPath } from "node:url";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig, getPayload } from "payload";
import sharp from "sharp";
import { Media } from "../src/payload/collections/Media";
import { Pages } from "../src/payload/collections/Pages";
import { Users } from "../src/payload/collections/Users";
import { defaultPages } from "../src/payload/defaultPages";
import {
  defaultFooterContent,
  defaultHeaderContent,
} from "../src/payload/defaultSiteChrome";
import { Footer } from "../src/payload/globals/Footer";
import { Header } from "../src/payload/globals/Header";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
const projectRoot = path.resolve(dirname, "..");

const config = buildConfig({
  admin: {
    user: Users.slug,
  },
  collections: [Users, Media, Pages],
  globals: [Header, Footer],
  cors: [process.env.NEXTAUTH_URL ?? "http://localhost:3000"],
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL ?? "file:./payload.db",
    },
    push: false,
  }),
  editor: lexicalEditor(),
  graphQL: {
    disable: false,
  },
  secret: process.env.PAYLOAD_SECRET ?? "dev-payload-secret",
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, "../src/payload-types.ts"),
  },
});

const payload = await getPayload({ config });

async function getMediaId(args: {
  alt: string;
  filename?: string;
  url: string;
}) {
  const filenameFromPath = args.filename ?? path.basename(args.url);
  const existing = await payload.find({
    collection: "media",
    limit: 1,
    pagination: false,
    where: {
      filename: {
        equals: filenameFromPath,
      },
    },
  });

  if (existing.docs[0]?.id) {
    const mediaID = existing.docs[0].id;

    await payload.update({
      collection: "media",
      data: {
        alt: args.alt,
      },
      id: mediaID,
    });

    return mediaID;
  }

  const filePath = path.resolve(projectRoot, "public", args.url.replace(/^\//, ""));
  const created = await payload.create({
    collection: "media",
    data: {
      alt: args.alt,
    },
    filePath,
  });

  return created.id;
}

try {
  await payload.updateGlobal({
    slug: "header",
    data: {
      cta: {
        label: defaultHeaderContent.cta.label,
        type: "custom",
        url: defaultHeaderContent.cta.href,
      },
      logo: await getMediaId({
        alt: defaultHeaderContent.logo.alt,
        filename: defaultHeaderContent.logo.filename,
        url: defaultHeaderContent.logo.url,
      }),
      navigation: defaultHeaderContent.navigation.map((item) => ({
        link: {
          label: item.label,
          type: "custom",
          url: item.href,
        },
      })),
    },
  });
  payload.logger.info("Updated header global seed");

  await payload.updateGlobal({
    slug: "footer",
    data: {
      associates: await Promise.all(
        defaultFooterContent.associates.map(async (associate) => ({
          image: await getMediaId({
            alt: associate.image.alt,
            filename: associate.image.filename,
            url: associate.image.url,
          }),
          linkUrl: associate.linkUrl,
        })),
      ),
      associatesHeading: defaultFooterContent.associatesHeading,
      footerLinks: defaultFooterContent.footerLinks,
      providedHeading: defaultFooterContent.providedHeading,
      providedLogo: await getMediaId({
        alt: defaultFooterContent.providedLogo.alt,
        filename: defaultFooterContent.providedLogo.filename,
        url: defaultFooterContent.providedLogo.url,
      }),
      providedLogoLinkUrl: defaultFooterContent.providedLogoLinkUrl,
    },
  });
  payload.logger.info("Updated footer global seed");

  for (const page of defaultPages) {
    const existing = await payload.find({
      collection: "pages",
      limit: 1,
      pagination: false,
      where: {
        path: {
          equals: page.path,
        },
      },
    });

    const layout = await Promise.all(
      page.layout.map(async (block) => {
        if (block.blockType !== "highlightCard") {
          return block;
        }

        return {
          ...block,
          image: await getMediaId({
            alt: block.image.alt,
            filename: block.image.filename,
            url: block.image.url,
          }),
        };
      }),
    );

    const data = {
      _status: "published",
      layout,
      navigationGroup: page.navigationGroup,
      navigationLabel: page.navigationLabel,
      navigationOrder: page.navigationOrder,
      path: page.path,
      slug: page.slug,
      title: page.title,
    };

    if (existing.docs[0]?.id) {
      await payload.update({
        collection: "pages",
        data,
        id: existing.docs[0].id,
      });
      payload.logger.info(`Updated page seed for ${page.path}`);
      continue;
    }

    await payload.create({
      collection: "pages",
      data,
    });
    payload.logger.info(`Created page seed for ${page.path}`);
  }
} finally {
  await payload.destroy();
}
