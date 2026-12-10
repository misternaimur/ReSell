/** @format */
"use client";

import { useState, useEffect } from "react";
import DashboardHeading from "@/components/DashboardHeading";
import { getSellerAnalytics } from "@/lib/api/sellerActions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCircleDollarToSlot,
  faCartShopping,
  faBoxesStacked,
  faChartLine,
} from "@fortawesome/free-solid-svg-icons";
// 💡 সেশন থেকে লগইন করা ইউজারের ইমেইল বের করার হুক
import { useSession } from "@/lib/auth-client";

const SalesAnalyticsPage = () => {
  const { data: session, isPending: sessionLoading } = useSession();

  const [analyticsData, setAnalyticsData] = useState(null);
  const [totalProductsCount, setTotalProductsCount] = useState(0); // 💡 প্রোডাক্ট কাউন্ট স্টেট
  const [loading, setLoading] = useState(true);

  const sellerEmail = session?.user?.email;

  useEffect(() => {
    const fetchAnalyticsAndProducts = async () => {
      if (!sellerEmail) return;

      try {
        setLoading(true);

        // ১. এনালিটিক্স ডেটা ফেচ করা
        const analyticsRes = await getSellerAnalytics(sellerEmail);
        let targetData = null;
        if (analyticsRes) {
          targetData = analyticsRes.result || analyticsRes.data || analyticsRes;
        }

        // ২. 💡 প্রোডাক্ট এপিআই থেকে ডেটা ফেচ করে এই সেলারের টোটাল প্রোডাক্ট কাউন্ট বের করা
        const apiUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
        const productsRes = await fetch(`${apiUrl}/api/products`);

        let fetchedProductsCount = 0;
        if (productsRes.ok) {
          const productsData = await productsRes.json();
          // এপিআই স্ট্রাকচার অনুযায়ী অ্যারে খুঁজে বের করা (res.data বা সরাসরি res)
          const allProducts = Array.isArray(productsData)
            ? productsData
            : productsData.data || productsData.result || [];

          // লগইন করা সেলারের ইমেইলের সাথে ফিল্টার করে টোটাল কাউন্ট বের করা
          const sellerProducts = allProducts.filter(
            (prod) => prod.sellerEmail === sellerEmail,
          );
          fetchedProductsCount = sellerProducts.length;
        }

        // ৩. স্টেট সেট করা
        setTotalProductsCount(fetchedProductsCount);
        setAnalyticsData({
          stats: {
            totalRevenue: targetData?.stats?.totalRevenue ?? 0,
            totalOrders:
              targetData?.stats?.totalOrders ??
              targetData?.stats?.totalSales ??
              0,
            conversionRate: targetData?.stats?.conversionRate ?? "0.0%",
          },
          monthlySales: Array.isArray(targetData?.monthlySales)
            ? targetData.monthlySales
            : [],
          topProducts: Array.isArray(targetData?.topProducts)
            ? targetData.topProducts
            : [],
        });
      } catch (error) {
        console.error("Error fetching data for analytics page:", error);
      } finally {
        setLoading(false);
      }
    };

    if (!sessionLoading) {
      fetchAnalyticsAndProducts();
    }
  }, [sellerEmail, sessionLoading]);

  if (sessionLoading || loading) {
    return (
      <div className="flex justify-center py-24 text-on-surface">
        <span className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></span>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex justify-center py-24 text-on-surface-variant text-sm">
        Please log in to view your sales analytics.
      </div>
    );
  }

  const salesArray = analyticsData?.monthlySales || [];
  const maxSalesAmount =
    salesArray.length > 0
      ? Math.max(...salesArray.map((d) => d.amount ?? 0))
      : 1;

  return (
    <div className="space-y-8 mt-6 pb-12 text-on-surface max-w-6xl mx-auto px-4 sm:px-0">
      <DashboardHeading
        title="Sales analytics"
        description="Visual representation of your store's business performance. Track trends, revenue flows, and your top-performing products."
      />

      {/* 📊 Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* 1. Total revenue */}
        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl  flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-on-surface-variant ">
              Total revenue
            </p>
            <h3 className="text-2xl font-semibold text-primary">
              ৳ {analyticsData?.stats?.totalRevenue?.toLocaleString() ?? 0}
            </h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
            <FontAwesomeIcon icon={faCircleDollarToSlot} className="w-5 h-5" />
          </div>
        </div>

        {/* 2. Total products (ডাইনামিকালি ফিল্টার করা কাউন্ট) */}
        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl  flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-on-surface-variant ">
              Total products
            </p>
            <h3 className="text-2xl font-semibold text-on-surface">
              {totalProductsCount} Items
            </h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
            <FontAwesomeIcon icon={faBoxesStacked} className="w-5 h-5" />
          </div>
        </div>

        {/* 3. Total orders */}
        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl  flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-on-surface-variant ">
              Total orders
            </p>
            <h3 className="text-2xl font-semibold text-on-surface">
              {analyticsData?.stats?.totalOrders ?? 0} Orders
            </h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
            <FontAwesomeIcon icon={faCartShopping} className="w-5 h-5" />
          </div>
        </div>

        {/* 4. Conversion Rate */}
        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl  flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-on-surface-variant ">
              Conversion Rate
            </p>
            <h3 className="text-2xl font-semibold text-primary">
              {analyticsData?.stats?.conversionRate ?? "0.0%"}
            </h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
            <FontAwesomeIcon icon={faChartLine} className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* 📊 Main Layout (Charts Area) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Sales Trend */}
        <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl  space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-semibold text-on-surface">
                Monthly Sales Trend
              </h3>
              <p className="text-xs text-outline">
                Visual performance of total cashflow generated monthly
              </p>
            </div>
            <span className="text-xs font-semibold bg-primary/10 text-primary border border-primary/20 px-2.5 py-1 rounded-full flex items-center gap-1">
              H1 2026{" "}
              <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
            </span>
          </div>

          {/* Chart Display */}
          <div className="h-64 flex items-end gap-3 sm:gap-6 pt-6 border-b border-outline-variant px-2">
            {salesArray.length === 0 ? (
              <div className="w-full h-full flex items-center justify-center text-xs text-outline">
                No monthly analytical trends available.
              </div>
            ) : (
              salesArray.map((data) => {
                const currentAmount = data.amount ?? 0;
                const barHeight = `${(currentAmount / maxSalesAmount) * 100}%`;
                return (
                  <div
                    key={data.month}
                    className="flex-1 flex flex-col items-center group h-full justify-end relative"
                  >
                    <div className="opacity-0 group-hover:opacity-100 absolute bottom-full mb-2 bg-surface-container-low border border-outline-variant text-xs px-2 py-1 rounded-md text-primary tabular-nums pointer-events-none transition-opacity duration-200  z-10 whitespace-nowrap">
                      ৳{currentAmount.toLocaleString()}
                    </div>
                    <div
                      style={{ height: barHeight }}
                      className="w-full bg-primary/60 rounded-t-lg transition-colors duration-200 cursor-pointer  "
                    />
                    <span className="text-xs text-on-surface-variant mt-2 font-medium">
                      {data.month}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Top selling products */}
        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl  space-y-6">
          <div>
            <h3 className="text-base font-semibold text-on-surface">
              Top selling products
            </h3>
            <p className="text-xs text-outline">
              Highest grossing listed assets inside NaiSell
            </p>
          </div>

          <div className="space-y-5 pt-2">
            {analyticsData?.topProducts?.length === 0 ? (
              <p className="text-xs text-outline text-center py-6">
                No top products registered yet.
              </p>
            ) : (
              analyticsData?.topProducts?.map((product, index) => (
                <div
                  key={product.id || product._id || `prod-${index}`}
                  className="space-y-2"
                >
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-medium text-on-surface-variant truncate max-w-45">
                      {product.title}
                    </span>
                    <span className="tabular-nums text-on-surface-variant font-semibold">
                      {product.sales} sold
                    </span>
                  </div>

                  <div className="w-full h-2 bg-surface-container-low rounded-full overflow-hidden border border-outline-variant">
                    <div
                      style={{ width: `${product.percentage ?? 0}%` }}
                      className="h-full bg-primary rounded-full transition-colors duration-200"
                    />
                  </div>

                  <div className="flex justify-between items-center text-xs text-outline pt-0.5">
                    <span>Share Velocity</span>
                    <span className="text-primary font-medium">
                      ৳ {product.revenue?.toLocaleString() ?? 0}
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
};

export default SalesAnalyticsPage;
