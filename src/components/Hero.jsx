"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import {
  ShieldCheck,
  CircleArrowRightFill,
  ThunderboltFill,
  TagDollar,
} from "@gravity-ui/icons";

export default function Hero() {
  return (
    <section className="relative mx-auto max-w-[1600px] overflow-hidden bg-surface px-6 pb-16 pt-12 sm:px-12 md:pb-24 md:pt-20 lg:px-16 xl:px-24">
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 lg:gap-12 xl:gap-16">
        {/* LEFT: CONTENT AREA */}
        <div className="z-10 space-y-6 md:col-span-6 lg:col-span-7 lg:space-y-8">
          <div className="space-y-4 lg:space-y-5">
            {/* Tag/Badge */}
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              The future of resale
            </span>

            {/* Heading */}
            <h1 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-on-surface sm:text-4xl md:text-5xl lg:text-[52px] xl:text-[58px]">
              Your unused items,
              <br />
              <span className="text-primary">
                someone&rsquo;s next favorite find
              </span>
            </h1>

            {/* Description */}
            <p className="max-w-xl font-sans text-base leading-relaxed text-on-surface-variant lg:text-lg">
              A considered marketplace for verified second-hand goods. Buy,
              sell, and trade quality items with confidence and a lighter
              footprint.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Link href="/products" passHref>
              <Button className="h-12 rounded-lg bg-primary px-8 font-sans text-sm font-semibold text-on-primary transition-colors hover:bg-primary/90 lg:h-14 lg:text-base">
                Explore products
              </Button>
            </Link>

            <Link href="/sell" passHref>
              <Button
                variant="bordered"
                className="h-12 rounded-lg border-outline bg-transparent px-8 font-sans text-sm font-medium text-on-surface transition-colors hover:bg-on-surface/5 lg:h-14 lg:text-base"
              >
                Start selling
              </Button>
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-outline-variant/30 pt-6">
            {/* Badge 1 */}
            <div className="flex items-center gap-2 font-sans">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-semibold leading-none text-on-surface">
                  100% verified
                </p>
                <p className="mt-1 text-xs text-outline">Trusted sellers</p>
              </div>
            </div>

            {/* Badge 2 */}
            <div className="flex items-center gap-2 font-sans">
              <CircleArrowRightFill className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-semibold leading-none text-on-surface">
                  Circular by design
                </p>
                <p className="mt-1 text-xs text-outline">Sustainable loop</p>
              </div>
            </div>

            {/* Badge 3 */}
            <div className="flex items-center gap-2 font-sans">
              <ThunderboltFill className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-semibold leading-none text-on-surface">
                  Fast payouts
                </p>
                <p className="mt-1 text-xs text-outline">Secure transfers</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: PRODUCT COLLAGE */}
        <div className="relative mt-8 flex h-[450px] w-full items-center justify-center sm:h-[520px] md:col-span-6 md:mt-0 md:h-[500px] lg:col-span-5 lg:h-[580px] xl:h-[620px]">
          {/* Back Card: Camera Image */}
          <div className="absolute right-0 top-4 z-10 h-[75%] w-[70%] overflow-hidden rounded-2xl ">
            <img
              className="h-full w-full object-cover"
              alt="Premium vintage Leica camera"
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800"
              loading="lazy"
            />
          </div>

          {/* Front Card: Chair Image */}
          <div className="absolute bottom-2 left-4 z-20 h-[68%] w-[72%] -rotate-5 cursor-pointer overflow-hidden rounded-2xl border-[6px] border-surface-container-lowest  md:-left-4">
            <img
              className="h-full w-full object-cover"
              alt="Minimalist wooden chair"
              src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=800"
              loading="lazy"
            />
          </div>

          {/* Floating tag icon */}
          <div className="absolute left-[16%] top-[38%] z-30 flex h-14 w-14 items-center justify-center rounded-full border-4 border-surface-container-lowest bg-secondary-container text-on-secondary-container  md:left-[8%] lg:h-16 lg:w-16">
            <TagDollar className="h-6 w-6 lg:h-7 lg:w-7" />
          </div>
        </div>
      </div>
    </section>
  );
}
