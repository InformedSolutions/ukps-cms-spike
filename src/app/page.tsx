import HomePageContent from "@/components/tina/home-page-content";
import client from "../../tina/__generated__/client";

export default async function HomePage() {
  const variables = { relativePath: "home.md" };
  const result = await client.queries.homePage(variables);

  return (
    <HomePageContent
      data={result.data}
      query={result.query}
      variables={result.variables}
    />
  );
}
