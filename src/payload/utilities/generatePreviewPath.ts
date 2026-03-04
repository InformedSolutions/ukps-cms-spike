import { getBaseURL } from "@/payload/utilities/getBaseURL";

type GeneratePreviewPathArgs = {
  path?: string | null;
  reqOrigin?: string | null;
};

export function generatePreviewPath({ path, reqOrigin }: GeneratePreviewPathArgs) {
  if (!path) {
    return null;
  }

  return `${getBaseURL(reqOrigin)}${path}`;
}
