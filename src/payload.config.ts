import path from "node:path";
import { fileURLToPath } from "node:url";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import sharp from "sharp";
import { Media } from "@/payload/collections/Media";
import { Pages } from "@/payload/collections/Pages";
import { Users } from "@/payload/collections/Users";
import { Footer } from "@/payload/globals/Footer";
import { Header } from "@/payload/globals/Header";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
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
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
});
