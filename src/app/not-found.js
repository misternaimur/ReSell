/** @format */

import Link from "next/link";

export default function Custom404() {
  return (
    <div className="flex min-h-screen select-none flex-col items-center justify-center bg-background px-6 py-12 text-on-background">
      <div className="w-full max-w-lg text-center">
        <p className="font-display text-8xl font-semibold tracking-tight text-outline/40 sm:text-9xl">
          404
        </p>

        <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight text-on-surface">
          Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-md font-sans text-sm leading-relaxed text-on-surface-variant">
          The page you are looking for may have moved or been removed. Check the
          address, or head back to the marketplace.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-sans text-sm font-semibold text-on-primary transition-colors hover:bg-primary/90"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
