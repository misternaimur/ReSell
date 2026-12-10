"use client";

import React from "react";
import { Button } from "@heroui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLeaf,
  faWater,
  faTrashAlt,
  faGlobeAmericas,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

export default function SustainabilityImpact() {
  const impacts = [
    {
      id: 1,
      icon: faLeaf,
      title: "Carbon offset",
      stat: "65%",
      description:
        "Average CO2 reduction when a quality item is kept in use instead of replaced with new.",
    },
    {
      id: 2,
      icon: faWater,
      title: "Water saved",
      stat: "2.7k L",
      description:
        "Water preserved on average for every pre-loved cotton item kept in circulation.",
    },
    {
      id: 3,
      icon: faTrashAlt,
      title: "Waste diverted",
      stat: "140M",
      description:
        "Tons of textile and electronic waste kept out of landfill globally each year.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-surface px-6 py-16 sm:py-24 lg:px-12">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-outline-variant/40 bg-surface-container-lowest px-3 py-1.5 font-sans text-xs font-medium text-primary ">
                <FontAwesomeIcon
                  icon={faGlobeAmericas}
                  className="text-primary"
                />
                Our eco mission
              </span>
              <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-on-surface sm:text-4xl">
                Small choices,
                <br />
                <span className="text-primary">
                  measurable planetary impact
                </span>
              </h2>
            </div>

            <p className="max-w-lg font-sans text-sm leading-relaxed text-on-surface-variant sm:text-base">
              Buying something already made skips manufacturing, resource
              extraction, and shipping. These are the average savings per item.
            </p>

            <div className="pt-2">
              <Button
                endContent={
                  <FontAwesomeIcon
                    icon={faArrowRight}
                    className="text-xs transition-transform group-hover:translate-x-0.5"
                  />
                }
                className="group h-12 rounded-lg bg-primary px-6 font-sans font-semibold text-on-primary transition-colors hover:bg-primary/90"
              >
                Learn more about our green initiative
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-7">
            {impacts.map((item) => (
              <div
                key={item.id}
                className="group flex h-full flex-col justify-between rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-6 transition-colors duration-200 hover:border-primary/30"
              >
                <div className="space-y-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container-low text-base text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-on-primary">
                    <FontAwesomeIcon icon={item.icon} />
                  </div>

                  <h3 className="font-display text-3xl font-semibold tabular-nums tracking-tight text-on-surface transition-colors duration-200 group-hover:text-primary sm:text-4xl">
                    {item.stat}
                  </h3>
                </div>

                <div className="mt-8 space-y-1.5">
                  <h4 className="font-sans text-sm font-semibold tracking-tight text-on-surface">
                    {item.title}
                  </h4>
                  <p className="font-sans text-xs leading-relaxed text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
