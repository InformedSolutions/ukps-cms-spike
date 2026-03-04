import { redirect } from "next/navigation";
import {
  defaultAboutPath,
  getPagesByNavigationGroup,
} from "@/lib/payload-content";

export default async function AboutUsIndexPage() {
  const pages = await getPagesByNavigationGroup("about-us");

  redirect(pages[0]?.path ?? defaultAboutPath);
}
