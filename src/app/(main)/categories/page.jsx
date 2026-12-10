"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Display,
  BookOpen,
  Car,
  TShirt,
  Smartphone,
  ArrowRight,
  House,
  Thunderbolt,
  Gem,
  TagDollar,
} from "@gravity-ui/icons";

const CATEGORY_ICONS = {
  Electronics: Display,
  Furniture: BookOpen,
  Vehicles: Car,
  Fashion: TShirt,
  "Mobile Phones": Smartphone,
  Mobile: Smartphone,
  Home: House,
  Gaming: Thunderbolt,
  Sports: TagDollar,
  Jewelry: Gem,
};

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/categories`,
        );
        const data = await res.json();
        setCategories(data.filter(Boolean));
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <section className="min-h-screen bg-surface py-12 md:py-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 space-y-4">
          <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold font-sans">
            Browse by category
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-on-surface font-display">
            Shop by category
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant font-sans">
            Every listing on NaiSell sits in one of these categories.
          </p>
        </div>

        {/* Categories Grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-6">
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className="animate-pulse rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-6 lg:p-8 min-h-[200px]"
              >
                <div className="w-16 h-16 rounded-full bg-surface-container-high mx-auto mb-4" />
                <div className="h-4 bg-surface-container-high rounded w-2/3 mx-auto" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-6">
            {categories.map((cat, index) => {
              const IconComponent = CATEGORY_ICONS[cat] || Display;

              return (
                <Link
                  key={cat}
                  href={`/products?category=${encodeURIComponent(cat)}`}
                >
                  <div className="group flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-outline-variant/40 bg-surface-container-lowest p-6 transition-colors hover:border-primary/30 lg:min-h-[220px] lg:p-8">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/5 text-on-primary-variant transition-colors duration-200 group-hover:bg-primary group-hover:text-on-primary lg:h-16 lg:w-16">
                      <IconComponent className="h-6 w-6 lg:h-7 lg:w-7" />
                    </div>
                    <span className="text-center font-sans text-sm font-semibold tracking-tight text-on-surface lg:text-base">
                      {cat}
                    </span>
                    <span className="mt-1 font-sans text-xs text-outline transition-colors group-hover:text-primary">
                      Browse <ArrowRight className="inline h-3 w-3" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {!loading && categories.length === 0 && (
          <div className="text-center py-20">
            <p className="text-on-surface-variant font-sans">
              No categories found.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
