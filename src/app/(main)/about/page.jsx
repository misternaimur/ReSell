/** @format */

"use client";

import Link from "next/link";
import { FaHandshake, FaLeaf, FaShieldAlt } from "react-icons/fa";

const features = [
  {
    title: "Trusted marketplace",
    description:
      "Every listing is designed to give buyers confidence and sellers visibility.",
    icon: <FaShieldAlt className="text-primary" size={20} />,
  },
  {
    title: "Sustainable choices",
    description:
      "NaiSell helps extend the life of great products and reduce waste.",
    icon: <FaLeaf className="text-primary" size={20} />,
  },
  {
    title: "Community first",
    description:
      "We support genuine connections between buyers, sellers, and local communities.",
    icon: <FaHandshake className="text-primary" size={20} />,
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background px-6 py-16 text-on-background sm:px-8 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-8 sm:p-12">
          <div className="max-w-3xl">
            <p className="font-sans text-sm font-medium text-primary">
              About NaiSell
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-on-surface sm:text-5xl">
              A smarter way to buy and sell pre-loved goods.
            </h1>
            <p className="mt-5 font-sans text-lg leading-8 text-on-surface-variant">
              NaiSell brings together trusted buyers and sellers in one modern
              marketplace for refurbished, used, and premium second-hand
              products. Our mission is to make sustainable shopping simple,
              secure, and rewarding.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-outline-variant bg-surface-container-low p-6"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-surface-container-high">
                  {feature.icon}
                </div>
                <h2 className="font-sans text-lg font-semibold text-on-surface">
                  {feature.title}
                </h2>
                <p className="mt-2 font-sans text-sm leading-7 text-on-surface-variant">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="rounded-lg bg-primary px-5 py-2.5 font-sans text-sm font-semibold text-on-primary transition-colors hover:bg-primary/90"
            >
              Explore products
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border border-outline-variant px-5 py-2.5 font-sans text-sm font-semibold text-on-surface transition-colors hover:border-primary hover:text-primary"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
