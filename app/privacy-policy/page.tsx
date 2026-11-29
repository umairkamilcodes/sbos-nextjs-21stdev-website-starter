import type { Metadata } from "next";
import { getPage } from "@/lib/pages";
import { MarkdownPage } from "@/components/content/markdown-page";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("privacy-policy");
  return { title: page.title, description: page.description };
}

export default function Page() {
  return <MarkdownPage name="privacy-policy" />;
}
