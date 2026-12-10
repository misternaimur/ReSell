"use client";

import React from "react";
import Link from "next/link";
import {
  Display,
  BookOpen,
  Car,
  TShirt,
  Smartphone,
  ArrowRight,
} from "@gravity-ui/icons";

const CATEGORIES = [
  {
    id: 1,
    name: "Electronics",
    icon: Display,
    href: "/categories/electronics",
  },
  { id: 2, name: "Furniture", icon: BookOpen, href: "/categories/furniture" },
  { id: 3, name: "Vehicles", icon: Car, href: "/categories/vehicles" },
  { id: 4, name: "Fashion", icon: TShirt, href: "/categories/fashion" },
  { id: 5, name: "Mobile", icon: Smartphone, href: "/categories/mobile" },
];

export default function Categories() {
  return (
    <section className="relative mx-auto w-full max-w-[1600px] bg-surface px-6 py-16 sm:px-12 md:py-24 lg:px-16 xl:px-24">
      <div className="mx-auto w-full">
        {/* Header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-16">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-on-surface sm:text-3xl lg:text-4xl xl:text-[40px]">
              Shop by category
            </h2>
            <p className="font-sans text-sm text-on-surface-variant sm:text-base lg:text-lg">
              Curated selections from our most trusted sellers.
            </p>
          </div>

          <Link
            href="/categories"
            className="group flex items-center gap-2 font-sans text-sm font-semibold text-primary transition-colors duration-200 hover:text-primary/90 lg:text-base"
          >
            <span>View all categories</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Categories grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 lg:gap-6 xl:gap-8">
          {CATEGORIES.map((category) => {
            const IconComponent = category.icon;

            return (
              <Link key={category.id} href={category.href} className="block">
                <div className="group flex h-full min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-outline-variant/40 bg-surface-container-lowest p-6  transition-colors duration-200 hover:border-primary/30 sm:p-8 lg:min-h-[220px] lg:p-10 xl:min-h-[260px] xl:p-12">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary/5 text-on-primary-variant  transition-colors duration-300 group-hover:bg-primary group-hover:text-on-primary lg:mb-6 lg:h-16 lg:w-16 xl:h-20 xl:w-20">
                    <IconComponent className="h-6 w-6 lg:h-7 lg:w-7 xl:h-8 xl:w-8" />
                  </div>

                  <span className="text-center font-sans text-sm font-semibold tracking-tight text-on-surface transition-colors duration-200 group-hover:text-primary lg:text-base xl:text-lg">
                    {category.name}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
