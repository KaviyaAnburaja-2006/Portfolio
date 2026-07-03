import Link from "next/link";

export default function NotFound() {
  return (
    <main className="spotlight flex min-h-screen items-center justify-center px-6 text-center">
      <section className="glass max-w-xl rounded-lg p-10">
        <p className="section-kicker">404</p>
        <h1 className="mt-3 font-heading text-5xl font-bold">This page drifted off course.</h1>
        <p className="mt-5 text-muted dark:text-slate-300">
          Head back to Kaviya&apos;s portfolio and keep exploring the work that matters.
        </p>
        <Link
          href="/"
          className="magnetic mt-8 inline-flex rounded-full bg-ink px-6 py-3 font-button text-sm font-semibold text-white dark:bg-white dark:text-navy"
        >
          Back to portfolio
        </Link>
      </section>
    </main>
  );
}
