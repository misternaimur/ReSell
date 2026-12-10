/** @format */

"use client";

import Link from "next/link";

const faqs = [
  {
    question: "How do I start selling on NaiSell?",
    answer:
      "Create an account, complete your profile, and head to the dashboard to add your first product.",
  },
  {
    question: "Can I save products for later?",
    answer:
      "Yes. Any signed-in buyer can add products to their wishlist and revisit them anytime.",
  },
  {
    question: "How do I track my orders?",
    answer:
      "Visit the dashboard orders section to view status updates and manage your purchases.",
  },
];

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-background px-4 py-16 text-on-surface sm:px-8 lg:px-16">
      <div className="mx-auto max-w-5xl rounded-2xl border border-outline-variant bg-surface-container-lowest p-8 sm:p-12">
        <p className="font-sans text-sm font-medium text-primary">
          Help center
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Frequently asked questions
        </h1>
        <p className="mt-5 text-lg leading-8 text-on-surface-variant">
          Everything you need to know about shopping, selling, and managing your
          account.
        </p>

        <div className="mt-10 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="rounded-2xl border border-outline-variant bg-surface-container-low p-5"
            >
              <summary className="cursor-pointer text-lg font-semibold text-on-surface">
                {faq.question}
              </summary>
              <p className="mt-3 text-sm leading-7 text-on-surface-variant">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/contact"
            className="rounded-lg bg-primary px-5 py-2.5 font-sans text-sm font-semibold text-on-primary transition-colors hover:bg-primary/90"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
