/** @format */

"use client";

export default function VerificationPage() {
  return (
    <div className="min-h-screen bg-background px-4 py-16 text-on-surface sm:px-8 lg:px-16">
      <div className="mx-auto max-w-5xl rounded-2xl border border-outline-variant bg-surface-container-lowest p-8 sm:p-12">
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Trust and safety
        </h1>
        <p className="mt-5 text-lg leading-8 text-on-surface-variant">
          NaiSell is built to make trading feel safe, transparent, and reliable
          for everyone.
        </p>
        <div className="mt-8 space-y-4 text-sm leading-7 text-on-surface-variant">
          <p>• Verified account information helps build trust between users.</p>
          <p>
            • Clear product details and communication reduce misunderstandings.
          </p>
          <p>• Reporting tools and moderation help protect the community.</p>
        </div>
      </div>
    </div>
  );
}
