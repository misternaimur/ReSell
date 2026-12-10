/** @format */
"use client";

import { useState, useEffect } from "react";
import DashboardHeading from "@/components/DashboardHeading";
import { getPlatformAnalytics } from "@/lib/api/adminActions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

export default function AdminAnalyticsPage() {
  const [analytics, setAnalytics] = useState({
    userGrowth: [],
    monthlyOrders: [],
    categoryPerformance: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const res = await getPlatformAnalytics();
        if (isMounted && res && res.data) {
          setAnalytics(res.data);
        }
      } catch (error) {
        console.error("Failed to load platform analytics:", error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchAnalytics();
    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24 text-on-surface">
        <span className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></span>
      </div>
    );
  }

  // Calculation helpers
  const maxUserGrowth =
    analytics.userGrowth.length > 0
      ? Math.max(...analytics.userGrowth.map((d) => d.amount ?? 0))
      : 1;

  const maxMonthlyOrders =
    analytics.monthlyOrders.length > 0
      ? Math.max(...analytics.monthlyOrders.map((d) => d.amount ?? 0))
      : 1;

  return (
    <div className="space-y-8 mt-6 pb-12 text-on-background max-w-6xl mx-auto px-4 sm:px-0">
      <DashboardHeading
        title="Platform analytics"
        description="Deep insights into platform growth, user acquisition, and overall category performance."
      />

      {/* 📊 Main Layout (Charts Area) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 📈 User growth Chart */}
        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl  space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-semibold text-on-surface">
                User growth Chart
              </h3>
              <p className="text-xs text-outline">
                New user registrations over time
              </p>
            </div>
            <span className="text-xs font-semibold bg-surface-container-high text-on-surface-variant border border-outline-variant px-2 py-1 rounded-md">
              H1 2026
            </span>
          </div>

          <div className="h-56 flex items-end gap-2 sm:gap-4 pt-6 border-b border-outline-variant px-2">
            {analytics.userGrowth.length === 0 ? (
              <div className="w-full h-full flex items-center justify-center text-xs text-outline">
                No growth data available.
              </div>
            ) : (
              analytics.userGrowth.map((data, idx) => {
                const currentAmount = data.amount ?? 0;
                const barHeight = `${(currentAmount / maxUserGrowth) * 100}%`;
                return (
                  <div
                    key={`user-${idx}`}
                    className="flex-1 flex flex-col items-center group h-full justify-end relative"
                  >
                    <div className="opacity-0 group-hover:opacity-100 absolute bottom-full mb-2 bg-surface-container-low border border-outline-variant text-xs px-2 py-1 rounded-md text-primary tabular-nums pointer-events-none transition-opacity duration-200  z-10 whitespace-nowrap">
                      {currentAmount.toLocaleString()} users
                    </div>
                    <div
                      style={{ height: barHeight }}
                      className="w-full rounded-t-md bg-primary/50 transition-colors duration-200 cursor-pointer group-hover:bg-primary"
                    />
                    <span className="text-xs text-on-surface-variant mt-2 font-semibold ">
                      {data.month}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* 📦 Monthly orders Chart */}
        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl  space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-semibold text-on-surface">
                Monthly orders Chart
              </h3>
              <p className="text-xs text-outline">
                Total successful transactions platform-wide
              </p>
            </div>
            <span className="rounded-md border border-primary/20 bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
              H1 2026
            </span>
          </div>

          <div className="h-56 flex items-end gap-2 sm:gap-4 pt-6 border-b border-outline-variant px-2">
            {analytics.monthlyOrders.length === 0 ? (
              <div className="w-full h-full flex items-center justify-center text-xs text-outline">
                No order data available.
              </div>
            ) : (
              analytics.monthlyOrders.map((data, idx) => {
                const currentAmount = data.amount ?? 0;
                const barHeight = `${(currentAmount / maxMonthlyOrders) * 100}%`;
                return (
                  <div
                    key={`order-${idx}`}
                    className="flex-1 flex flex-col items-center group h-full justify-end relative"
                  >
                    <div className="opacity-0 group-hover:opacity-100 absolute bottom-full mb-2 bg-surface-container-low border border-outline-variant text-xs px-2 py-1 rounded-md text-primary tabular-nums pointer-events-none transition-opacity duration-200  z-10 whitespace-nowrap">
                      {currentAmount.toLocaleString()} orders
                    </div>
                    <div
                      style={{ height: barHeight }}
                      className="w-full rounded-t-md bg-primary/50 transition-colors duration-200 cursor-pointer group-hover:bg-primary"
                    />
                    <span className="text-xs text-on-surface-variant mt-2 font-semibold ">
                      {data.month}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* 🏆 Category Performance Chart */}
        <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl  space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-semibold text-on-surface">
                Category Performance
              </h3>
              <p className="text-xs text-outline">
                Revenue and volume distribution across top product categories
              </p>
            </div>
            <span className="text-xs font-semibold bg-primary/10 text-primary border border-primary/20 px-2.5 py-1 rounded-full flex items-center gap-1">
              Top Categories{" "}
              <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6 pt-4">
            {analytics.categoryPerformance.length === 0 ? (
              <p className="text-xs text-outline py-6 sm:col-span-2 text-center">
                No category data available.
              </p>
            ) : (
              analytics.categoryPerformance.map((cat, index) => (
                <div key={`cat-${index}`} className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold text-on-surface-variant">
                      {cat.category}
                    </span>
                    <span className="tabular-nums text-primary font-semibold">
                      {cat.percentage}% share
                    </span>
                  </div>

                  <div className="w-full h-2.5 bg-surface-container-high rounded-full overflow-hidden border border-outline-variant">
                    <div
                      style={{ width: `${cat.percentage ?? 0}%` }}
                      className="h-full rounded-full bg-primary transition-colors duration-200"
                    />
                  </div>

                  <div className="flex justify-between items-center text-xs text-outline">
                    <span>Generated Revenue</span>
                    <span className="text-on-surface-variant font-medium">
                      ৳ {cat.revenue?.toLocaleString() ?? 0}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
