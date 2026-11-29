import Link from "next/link";

export default function ThankYouPage() {
  return (
    <main className="mx-auto max-w-xl space-y-4 px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">You&apos;re in. Thank you.</h1>
      <p className="text-muted-foreground">
        Your receipt is on its way to your inbox, followed by your access details.
      </p>
      <Link href="/" className="text-sm underline underline-offset-4">
        Back to the home page
      </Link>
    </main>
  );
}
