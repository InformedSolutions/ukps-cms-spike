import { redirect } from "next/navigation";
import { defaultAboutSection } from "./about-sections";

export default function AboutUsIndexPage() {
  redirect(`/about-us/${defaultAboutSection.slug}`);
}
