import { UnsubscribeForm } from "./unsubscribe-form";

export const metadata = { title: "Unsubscribe", robots: { index: false } };

export default async function UnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ c?: string; s?: string; email?: string; product_id?: string }>;
}) {
  const { c = "", s = "", email = "", product_id = "" } = await searchParams;
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-md flex-col justify-center gap-4 px-6 py-24">
      <h1 className="text-2xl font-semibold">Unsubscribe</h1>
      <UnsubscribeForm cid={c} sig={s} email={email} productId={product_id} />
    </main>
  );
}
