import { getPage } from "@/lib/pages";

export async function MarkdownPage({ name }: { name: string }) {
  const page = await getPage(name);
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-24 md:px-8">
      <h1 className="text-3xl font-bold tracking-tight md:text-5xl">{page.title}</h1>
      {page.updated && <p className="mt-3 text-sm text-muted-foreground">Last updated {page.updated}</p>}
      <article
        className="prose prose-lg mt-10 max-w-none dark:prose-invert prose-a:text-primary prose-headings:tracking-tight"
        dangerouslySetInnerHTML={{ __html: page.html }}
      />
    </main>
  );
}
