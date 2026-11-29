import type { Metadata } from "next";
import { getPage } from "@/lib/pages";
import { MarkdownPage } from "@/components/content/markdown-page";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("terms-of-service");
  return { title: page.title, description: page.description };
}

export default function Page() {
  return <MarkdownPage name="terms-of-service" />;
}
