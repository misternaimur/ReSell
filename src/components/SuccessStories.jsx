"use client";

import React from "react";
import { Avatar } from "@heroui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

export default function SuccessStories({ stories = [] }) {
  const displayStories =
    stories.length > 0
      ? stories
      : [
          {
            _id: "story001",
            name: "Anika Rahman",
            role: "Verified buyer",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anika",
            rating: 5,
            comment:
              "I was hesitant about buying a pre-loved designer handbag, but NaiSell's verification process gave me full confidence. The item arrived in pristine condition.",
            itemTraded: "Classic heritage leather tote",
          },
          {
            _id: "story002",
            name: "Tanvir Ahmed",
            role: "Verified seller",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tanvir",
            rating: 5,
            comment:
              "Sold my gaming console within 48 hours of listing. The payout was fast, and the communication with the buyer was straightforward.",
            itemTraded: "Midnight series X",
          },
          {
            _id: "story003",
            name: "Arif Chowdhury",
            role: "Verified buyer",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arif",
            rating: 5,
            comment:
              "Found an amazing deal on a titanium smartwatch. The platform is clean, elegant, and avoids the clutter of traditional resale sites.",
            itemTraded: "Ultra titanium smartwatch",
          },
        ];

  return (
    <section className="border-t border-outline-variant/20 bg-surface px-6 py-16 sm:py-20 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* SECTION HEADER */}
        <div className="mx-auto mb-14 max-w-2xl space-y-3 text-center">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 font-sans text-xs font-medium text-primary">
            Community voices
          </span>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-on-surface sm:text-3xl md:text-4xl">
            What buyers and sellers say
          </h2>
          <p className="font-sans text-sm text-on-surface-variant sm:text-base">
            Real trades, in their own words.
          </p>
        </div>

        {/* STORIES GRID */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {displayStories.map((story) => (
            <div
              key={story._id}
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-6 lg:p-8"
            >
              <div className="z-10 space-y-4">
                {/* Rating */}
                <div className="flex gap-1">
                  {[...Array(story.rating || 5)].map((_, i) => (
                    <FontAwesomeIcon
                      key={i}
                      icon={faStar}
                      className="h-3.5 w-3.5 text-primary"
                    />
                  ))}
                </div>

                {/* Comment */}
                <p className="font-sans text-sm leading-relaxed text-on-surface-variant sm:text-base">
                  &ldquo;{story.comment}&rdquo;
                </p>
              </div>

              {/* Profile footer */}
              <div className="z-10 mt-6 flex items-center justify-between border-t border-outline-variant/20 pt-6">
                <div className="flex items-center gap-3">
                  <Avatar
                    src={story.avatar}
                    className="h-10 w-10 border border-outline-variant/40 bg-surface-container-low"
                  />
                  <div>
                    <h4 className="font-sans text-sm font-semibold text-on-surface">
                      {story.name}
                    </h4>
                    <p className="font-sans text-xs font-medium text-primary">
                      {story.role}
                    </p>
                  </div>
                </div>

                {story.itemTraded && (
                  <span className="max-w-[120px] truncate rounded-md bg-surface-container-low px-2.5 py-1 font-sans text-xs font-semibold text-on-surface-variant">
                    {story.itemTraded}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
