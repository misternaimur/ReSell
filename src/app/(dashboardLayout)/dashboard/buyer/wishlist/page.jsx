/** @format */
"use client";

import { useState, useEffect } from "react";
import { useSession } from "@/lib/auth-client";
import Link from "next/link";
import DashboardHeading from "@/components/DashboardHeading";
import { FaTrashAlt, FaEye, FaHeart, FaShoppingCart } from "react-icons/fa";
import { getBuyerWishlist, removeFromWishlist } from "@/lib/api/buyerActions";
import Image from "next/image";
const WishlistPage = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null); // নির্দিষ্ট আইটেম ডিলিট করার ট্র্যাকিং

  const { data: session } = useSession();
  const buyerEmail = session?.user?.email || "";

  useEffect(() => {
    if (!buyerEmail) return;
    let isMounted = true;
    const load = async () => {
      try {
        setLoading(true);
        const res = await getBuyerWishlist(buyerEmail);
        const items = Array.isArray(res)
          ? res
          : Array.isArray(res?.products)
            ? res.products
            : Array.isArray(res?.result)
              ? res.result
              : [];

        if (isMounted) setWishlistItems(items);
      } catch (error) {
        console.error("Error fetching wishlist:", error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    load();
    return () => {
      isMounted = false;
    };
  }, [buyerEmail]);

  // ❌ উইশলিস্ট থেকে প্রোডাক্ট রিমুভ করার ফাংশন
  const handleRemoveFromWishlist = async (id) => {
    try {
      setActionLoading(id);
      const data = await removeFromWishlist(id, buyerEmail);

      if (data?.success !== false) {
        // রিয়েল-টাইমে স্টেট থেকে আইটেমটি বাদ দেওয়া
        setWishlistItems((prev) => prev.filter((item) => item._id !== id));
      } else {
        alert(`❌ Error: ${data.message}`);
      }
    } catch (error) {
      console.error("Error removing item:", error);
      alert("❌ Something went wrong.");
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="space-y-8 mt-6 pb-12 text-on-surface max-w-6xl mx-auto px-4">
      {/* 🎯 হেডিং সেকশন */}
      <DashboardHeading
        title="My Wishlist"
        description="Keep track of products you love. Save them here for future purchase or monitor price drops."
      />

      {/* 📦 উইশলিস্ট প্রোডাক্ট গ্রিড */}
      {loading ? (
        <div className="text-center py-20 text-outline text-sm ">
          Loading your wishlist items...
        </div>
      ) : wishlistItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center p-12 bg-surface-container-lowest border border-outline-variant/60 rounded-2xl  py-20">
          <div className="w-16 h-16 bg-surface-container-low rounded-full flex items-center justify-center text-outline mb-4 border border-outline-variant">
            <FaHeart size={24} />
          </div>
          <h3 className="text-lg font-semibold text-on-surface-variant">
            Your wishlist is empty
          </h3>
          <p className="text-outline text-xs mt-1 max-w-xs">
            Explore NaiSell marketplace and tap the heart icon on items you want
            to save.
          </p>
          <Link
            href="/products"
            className="mt-6 rounded-lg bg-primary px-5 py-2.5 text-xs font-semibold text-on-primary transition-colors hover:bg-primary/90"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlistItems.map((item) => (
            <div
              key={item._id}
              className="bg-surface-container-lowest border border-outline-variant/80 rounded-2xl  overflow-hidden flex flex-col group relative transition-colors duration-300 hover:border-outline-variant/80 "
            >
              {/* প্রোডাক্ট ইমেজ */}
              <div className="relative aspect-square w-full bg-surface-container-low overflow-hidden border-b border-outline-variant">
                <Image
                  src={item.image}
                  alt={item.title}
                  className="object-cover"
                  fill
                />

                {/* কন্ডিশন ট্যাগ (যেমন: Used, Like New) */}
                {item.condition && (
                  <span className="absolute left-3 top-3 rounded-md border border-outline-variant bg-surface-container-low px-2 py-0.5 text-xs font-medium text-primary">
                    {item.condition}
                  </span>
                )}

                {/* উইশলিস্ট থেকে ডিলিট করার কাস্টম ওভারলে বাটন */}
                <button
                  onClick={() => handleRemoveFromWishlist(item._id)}
                  disabled={actionLoading === item._id}
                  className="absolute top-3 right-3 p-2 bg-surface-container-lowest/90 text-error border border-error/20 rounded-lg hover:bg-error hover:text-on-error transition-colors duration-200 "
                  title="Remove from wishlist"
                >
                  <FaTrashAlt
                    size={12}
                    className={
                      actionLoading === item._id ? "animate-pulse" : ""
                    }
                  />
                </button>
              </div>

              {/* প্রোডাক্ট ইনফো কন্টেন্ট */}
              <div className="p-4 flex flex-col grow space-y-3">
                <div className="space-y-1">
                  <span className="text-xs text-outline font-semibold ">
                    {item.category || "General"}
                  </span>
                  <h3 className="font-semibold text-on-surface text-sm line-clamp-1 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                </div>

                <div className="flex items-baseline justify-between pt-1">
                  <span className="text-base font-semibold text-primary">
                    ৳ {item.price}
                  </span>
                  {item.stock <= 0 && (
                    <span className="text-xs font-semibold text-error ">
                      Out of stock
                    </span>
                  )}
                </div>

                {/* অ্যাকশন বাটন গ্রুপ */}
                <div className="grid grid-cols-5 gap-2 pt-2 mt-auto">
                  {/* প্রোডাক্ট ডিটেইলস পেজ লিঙ্ক */}
                  <Link
                    href={`/products/${item.productId || item._id}`}
                    className="col-span-2 flex items-center justify-center p-2.5 rounded-xl border border-outline-variant hover:bg-surface-container-high text-on-surface-variant hover:text-primary text-xs font-medium transition-colors"
                    title="View Product details"
                  >
                    <FaEye size={14} />
                  </Link>

                  {/* কার্টে অ্যাড করার ডামি বা কাস্টম অ্যাকশন বাটন */}
                  <button
                    disabled={item.stock <= 0}
                    className={`col-span-3 flex items-center justify-center gap-1.5 p-2.5 rounded-xl text-xs font-semibold transition-colors  ${
                      item.stock > 0
                        ? "bg-primary text-on-primary hover:bg-primary/90"
                        : "bg-surface-container-lowest border border-outline-variant text-outline cursor-not-allowed"
                    }`}
                  >
                    <FaShoppingCart size={12} />
                    <span>Buy</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
