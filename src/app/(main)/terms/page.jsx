/** @format */

"use client";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background px-4 py-16 text-on-surface sm:px-8 lg:px-16">
      <div className="mx-auto max-w-5xl rounded-2xl border border-outline-variant bg-surface-container-lowest p-8 sm:p-12">
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Terms of service
        </h1>
        <p className="mt-5 text-lg leading-8 text-on-surface-variant">
          By using NaiSell, you agree to use the platform responsibly and
          respect the rights of other buyers and sellers.
        </p>
        <div className="mt-8 space-y-4 text-sm leading-7 text-on-surface-variant">
          <p>1. Users must provide accurate account and product information.</p>
          <p>
            2. Transactions and communications should remain respectful and
            lawful.
          </p>
          <p>
            3. NaiSell reserves the right to review or remove listings that
            violate platform policy.
          </p>
        </div>
      </div>
    </div>
  );
}
