"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBoxOpen,
  faStore,
  faUsers,
  faCircleCheck,
} from "@fortawesome/free-solid-svg-icons";

export default function MarketplaceStats({ stats }) {
  const displayStats = [
    {
      id: "products",
      label: "Total products",
      value: stats?.totalProducts ?? 12450,
      icon: faBoxOpen,
    },
    {
      id: "sellers",
      label: "Total sellers",
      value: stats?.totalSellers ?? 1820,
      icon: faStore,
    },
    {
      id: "buyers",
      label: "Total buyers",
      value: stats?.totalBuyers ?? 9430,
      icon: faUsers,
    },
    {
      id: "orders",
      label: "Completed orders",
      value: stats?.completedOrders ?? 8940,
      icon: faCircleCheck,
    },
  ];

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1).replace(/\.0$/, "") + "k+";
    }
    return num;
  };

  return (
    <section className="relative overflow-hidden bg-primary px-6 py-16 text-on-primary md:py-20 lg:px-12">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-8 md:gap-12 lg:grid-cols-4">
          {displayStats.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col items-center space-y-3 p-4 text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-container-lowest/10 text-xl text-primary-container">
                <FontAwesomeIcon icon={stat.icon} />
              </div>

              <h3 className="font-display text-3xl font-semibold tabular-nums tracking-tight text-on-primary sm:text-4xl md:text-5xl">
                {formatNumber(stat.value)}
              </h3>

              <p className="font-sans text-xs font-medium text-on-primary/80 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
