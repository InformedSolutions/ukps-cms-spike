import "@payloadcms/next/css";
import config from "@payload-config";
import { RootLayout, handleServerFunctions } from "@payloadcms/next/layouts";
import { importMap } from "./importMap";

async function serverFunction(args: {
  args: Record<string, unknown>;
  name: string;
}) {
  "use server";

  return handleServerFunctions({
    ...args,
    config,
    importMap,
  });
}

export default function PayloadAdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return RootLayout({
    children,
    config,
    importMap,
    serverFunction,
  });
}
