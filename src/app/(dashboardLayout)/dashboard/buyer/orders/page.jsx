/** @format */
"use client";

import { useState, useEffect, useCallback } from "react";
import DashboardHeading from "@/components/DashboardHeading";
import { getBuyerOrders, cancelBuyerOrder } from "@/lib/api/buyerActions";
import {
  FaShoppingBag,
  FaEye,
  FaTimesCircle,
  FaClock,
  FaCheckCircle,
  FaTruck,
  FaBan,
  FaTimes,
} from "react-icons/fa";

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  // 📧 সেশন ম্যাপ করার জন্য ডামি রিয়েল ইমেইল
  const buyerEmail = "buyer@naisell.com";

  // 📥 ডাটাবেজ থেকে বায়ারের রিয়েল অর্ডার লিস্ট ফেচ করা
  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getBuyerOrders(buyerEmail);

      // ব্যাকএন্ড সরাসরি অ্যারে বা অবজেক্টের ভেতর রেজাল্ট পাঠালে হ্যান্ডেল করার লজিক
      if (data && Array.isArray(data)) {
        setOrders(data);
      } else if (data && Array.isArray(data.result)) {
        setOrders(data.result);
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.error("Error fetching orders from database:", error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, [buyerEmail]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchOrders();
  }, [fetchOrders]);

  // ❌ অর্ডার বাতিল করার হ্যান্ডলার
  const handleCancelOrder = async (orderId) => {
    if (!confirm("Are you sure you want to cancel this order?")) return;

    try {
      setActionLoading(true);
      const data = await cancelBuyerOrder(orderId);

      // ব্যাকএন্ড রেসপন্স সফল হলে (success/acknowledged/modifiedCount চেক)
      if (
        data &&
        (data.success || data.acknowledged || data.modifiedCount > 0)
      ) {
        alert("🔒 Order cancelled successfully.");

        // ১. মেইন টেবিল স্টেট আপডেট (পেজ রিফ্রেশ ছাড়া)
        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === orderId || order.id === orderId
              ? { ...order, status: "Cancelled" }
              : order,
          ),
        );

        // ২. ওপেন থাকা মোডালের ভেতরের স্ট্যাটাস ইনস্ট্যান্টলি সিঙ্ক করা
        if (
          selectedOrder &&
          (selectedOrder._id === orderId || selectedOrder.id === orderId)
        ) {
          setSelectedOrder((prev) => ({ ...prev, status: "Cancelled" }));
        }
      } else {
        alert(`❌ Error: ${data?.message || "Failed to cancel order"}`);
      }
    } catch (error) {
      console.error("Error cancelling order:", error);
      alert("❌ Failed to connect to server.");
    } finally {
      setActionLoading(false);
    }
  };

  // 🔍 ডিটেইলস মোডাল ওপেন করা
  const handleViewDetails = (order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  // 🎨 ডাইনামিক স্ট্যাটাস স্টাইল ও কালার গাইড
  const getStatusStyles = (status) => {
    switch (status) {
      case "Pending":
        return {
          bg: "bg-surface-container-high text-on-surface-variant border-outline-variant",
          icon: <FaClock className="inline mr-1.5" />,
        };
      case "Accepted":
        return {
          bg: "bg-surface-container-high text-on-surface-variant border-outline-variant",
          icon: <FaCheckCircle className="inline mr-1.5" />,
        };
      case "Shipped":
        return {
          bg: "bg-primary/10 text-primary border-primary/20",
          icon: <FaTruck className="inline mr-1.5" />,
        };
      case "Delivered":
        return {
          bg: "bg-primary/10 text-primary border-primary/20",
          icon: <FaCheckCircle className="inline mr-1.5" />,
        };
      case "Cancelled":
      case "Rejected":
        return {
          bg: "bg-error/10 text-error border-error/20",
          icon: <FaBan className="inline mr-1.5" />,
        };
      default:
        return {
          bg: "bg-surface-container-high text-on-surface-variant border-outline/20",
          icon: null,
        };
    }
  };

  return (
    <div className="space-y-8 mt-6 pb-12 text-on-surface max-w-6xl mx-auto px-4">
      {/* 🎯 হেডিং সেকশন */}
      <DashboardHeading
        title="My orders"
        description="Manage and track your purchased items, view real-time shipping status, or cancel items before dispatch."
      />

      {/* 📋 গ্লাস-মরফিজম টেবিল কন্টেইনার */}
      <div className="bg-surface-container-lowest border border-outline-variant/80 rounded-2xl  overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant text-xs font-semibold border-b border-outline-variant">
                <th className="p-4 pl-6">Order ID</th>
                <th className="p-4">Date</th>
                <th className="p-4">Total amount</th>
                <th className="p-4">Status</th>
                <th className="p-4 pr-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant text-sm">
              {loading ? (
                <tr>
                  <td colSpan="5" className="p-12 text-center text-outline">
                    <span className="animate-spin rounded-full h-6 w-6 border-2 border-primary border-t-transparent inline-block mr-3 align-middle"></span>
                    Loading your database orders...
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="p-12 text-center text-on-surface-variant"
                  >
                    No active orders found in your buyer account history. Start
                    shopping!
                  </td>
                </tr>
              ) : (
                orders.map((order) => {
                  const currentId = order._id || order.id;
                  const styles = getStatusStyles(order.status);
                  const isCancellable =
                    order.status === "Pending" || order.status === "Accepted";

                  return (
                    <tr
                      key={currentId}
                      className="hover:bg-surface-container-lowest transition-colors group"
                    >
                      <td className="p-4 pl-6 tabular-nums text-primary text-xs">
                        #{currentId ? currentId.slice(-8).toUpperCase() : "N/A"}
                      </td>
                      <td className="p-4 text-on-surface-variant">
                        {order.orderDate
                          ? new Date(order.orderDate).toLocaleDateString()
                          : "N/A"}
                      </td>
                      <td className="p-4 font-semibold text-primary">
                        ৳ {(order.totalAmount || order.price)?.toLocaleString()}
                      </td>
                      <td className="p-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${styles.bg}`}
                        >
                          {styles.icon}
                          {order.status}
                        </span>
                      </td>
                      <td className="p-4 pr-6">
                        <div className="flex items-center justify-center gap-3">
                          {/* ডিটেইলস ভিউ বাটন */}
                          <button
                            onClick={() => handleViewDetails(order)}
                            className="p-2 text-primary hover:bg-primary/10 rounded-xl transition-colors"
                            title="View details"
                          >
                            <FaEye size={16} />
                          </button>

                          {/* ক্যানসেল বাটন */}
                          <button
                            onClick={() =>
                              isCancellable && handleCancelOrder(currentId)
                            }
                            disabled={!isCancellable || actionLoading}
                            className={`p-2 rounded-xl transition-colors ${
                              isCancellable
                                ? "text-error hover:bg-error/10 cursor-pointer"
                                : "text-outline cursor-not-allowed"
                            }`}
                            title={
                              isCancellable ? "Cancel Order" : "Cannot Cancel"
                            }
                          >
                            <FaTimesCircle size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 🔍 ডিটেইলস মোডাল */}
      {isModalOpen && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* ব্যাকড্রপ লেয়ার */}
          <div
            className="fixed inset-0 bg-black/75 transition-opacity"
            onClick={() => setIsModalOpen(false)}
          />

          {/* মোডাল উইন্ডো কন্টেন্ট */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative z-10 flex flex-col text-on-surface">
            {/* হেডার */}
            <div className="p-5 border-b border-outline-variant flex items-center justify-between">
              <div className="flex items-center gap-2 text-primary font-semibold text-lg">
                <FaShoppingBag />
                <h3>
                  Order Details ( #
                  {(selectedOrder._id || selectedOrder.id)
                    .slice(-8)
                    .toUpperCase()}{" "}
                  )
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-on-surface-variant hover:text-on-surface p-1 rounded-lg hover:bg-surface-container-high transition-colors"
              >
                <FaTimes size={18} />
              </button>
            </div>

            {/* মোডাল বডি */}
            <div className="p-6 space-y-6 overflow-y-auto custom-scrollbar">
              {/* স্ট্যাটাস ও পেমেন্ট */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-surface-container-low p-4 rounded-xl border border-outline-variant/80 gap-3">
                <div>
                  <p className="text-xs text-outline ">Current Status</p>
                  <div className="mt-1">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusStyles(selectedOrder.status).bg}`}
                    >
                      {getStatusStyles(selectedOrder.status).icon}
                      {selectedOrder.status}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-outline text-left sm:text-right">
                    Payment Status
                  </p>
                  <p
                    className={`text-sm font-semibold mt-1 ${selectedOrder.paymentStatus === "Paid" ? "text-primary" : "text-primary"}`}
                  >
                    {selectedOrder.paymentStatus || "Pending"}
                  </p>
                </div>
              </div>

              {/* প্রোডাক্ট লিস্ট */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-on-surface-variant">
                  Items Ordered
                </h4>
                <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                  {Array.isArray(selectedOrder.products) ? (
                    selectedOrder.products.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-surface-container-low border border-outline-variant/40 rounded-xl gap-4"
                      >
                        <div className="flex items-center gap-3">
                          {(item.image || item.productImage) && (
                            <img
                              src={item.image || item.productImage}
                              alt={item.title || item.productTitle}
                              className="w-12 h-12 object-cover rounded-lg border border-outline-variant flex-shrink-0"
                            />
                          )}
                          <div>
                            <p className="text-sm font-semibold text-on-surface line-clamp-1">
                              {item.title ||
                                item.productTitle ||
                                selectedOrder.productTitle}
                            </p>
                            <p className="text-xs text-outline">
                              Quantity: {item.quantity || 1}
                            </p>
                          </div>
                        </div>
                        <p className="text-sm font-semibold text-on-surface-variant flex-shrink-0">
                          ৳{" "}
                          {(
                            item.price || selectedOrder.price
                          )?.toLocaleString()}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="flex items-center justify-between p-3 bg-surface-container-low border border-outline-variant/40 rounded-xl gap-4">
                      <div className="flex items-center gap-3">
                        {(selectedOrder.productImage ||
                          selectedOrder.image) && (
                          <img
                            src={
                              selectedOrder.productImage || selectedOrder.image
                            }
                            alt={selectedOrder.productTitle}
                            className="w-12 h-12 object-cover rounded-lg border border-outline-variant flex-shrink-0"
                          />
                        )}
                        <div>
                          <p className="text-sm font-semibold text-on-surface line-clamp-1">
                            {selectedOrder.productTitle}
                          </p>
                          <p className="text-xs text-outline">Quantity: 1</p>
                        </div>
                      </div>
                      <p className="text-sm font-semibold text-on-surface-variant flex-shrink-0">
                        ৳ {selectedOrder.price?.toLocaleString()}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* অ্যাড্রেস ও ট্রানজেকশন আইডি */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-surface-container-low p-4 rounded-xl border border-outline-variant/30">
                <div className="space-y-1">
                  <p className="font-semibold text-on-surface-variant ">
                    Shipping address
                  </p>
                  <p className="text-on-surface-variant leading-relaxed">
                    {selectedOrder.shippingAddress ||
                      selectedOrder.buyer?.address ||
                      "No address provided."}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-on-surface-variant ">
                    Transaction ID
                  </p>
                  <p className="text-primary tabular-nums select-all bg-surface-container-low p-1 px-2 rounded border border-outline-variant inline-block mt-0.5">
                    {selectedOrder.transactionId || "N/A"}
                  </p>
                </div>
              </div>

              {/* টোটাল অ্যামাউন্ট ক্যালকুলেশন */}
              <div className="flex justify-end text-right items-center gap-4 border-t border-dashed border-outline-variant pt-4">
                <span className="text-on-surface-variant text-sm">
                  Grand Total:
                </span>
                <span className="text-2xl font-semibold text-primary">
                  ৳{" "}
                  {(
                    selectedOrder.totalAmount || selectedOrder.price
                  )?.toLocaleString()}
                </span>
              </div>
            </div>

            {/* ফুটার বাটন অ্যাকশন */}
            <div className="p-4 border-t border-outline-variant flex justify-end gap-3 bg-surface-container-low">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2.5 rounded-xl border border-outline-variant hover:bg-surface-container-high text-sm font-medium transition-colors"
              >
                Close
              </button>

              {/* মোডালের ভেতর থেকে কন্ডিশনাল ক্যানসেল বাটন */}
              {(selectedOrder.status === "Pending" ||
                selectedOrder.status === "Accepted") && (
                <button
                  onClick={() =>
                    handleCancelOrder(selectedOrder._id || selectedOrder.id)
                  }
                  disabled={actionLoading}
                  className="px-5 py-2.5 bg-error text-on-error font-semibold rounded-xl text-sm  hover:opacity-90 transition-colors disabled:opacity-50"
                >
                  {actionLoading ? "Cancelling..." : "Cancel Order"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyOrdersPage;
