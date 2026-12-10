/** @format */
"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import DashboardHeading from "@/components/DashboardHeading";
import {
  getPlatformOrders,
  updatePlatformOrderStatus,
} from "@/lib/api/adminActions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faClipboardCheck,
  faBoxOpen,
  faTruckFast,
  faBan,
  faScaleBalanced,
} from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const queryParams = {
        search: search.trim(),
        status: statusFilter,
      };
      const res = await getPlatformOrders(queryParams);

      if (res && Array.isArray(res.result)) {
        setOrders(res.result);
      } else if (res && Array.isArray(res.data)) {
        setOrders(res.data);
      } else if (res && Array.isArray(res)) {
        setOrders(res);
      } else {
        // Fallback fake data for UI testing
        setOrders([
          {
            _id: "ord-1",
            buyerEmail: "buyer1@example.com",
            sellerEmail: "seller1@example.com",
            productTitle: "Used iPhone 13 Pro",
            price: 65000,
            status: "pending",
            createdAt: new Date().toISOString(),
          },
          {
            _id: "ord-2",
            buyerEmail: "buyer2@example.com",
            sellerEmail: "seller2@example.com",
            productTitle: "Vintage Leather Jacket",
            price: 4500,
            status: "processing",
            createdAt: new Date().toISOString(),
          },
          {
            _id: "ord-3",
            buyerEmail: "buyer3@example.com",
            sellerEmail: "seller1@example.com",
            productTitle: "Broken MacBook Pro",
            price: 15000,
            status: "disputed",
            createdAt: new Date().toISOString(),
          },
        ]);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchOrders();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchOrders]);

  const handleStatusUpdate = async (orderId, newStatus) => {
    if (
      !window.confirm(
        `Are you sure you want to forcibly update this order to "${newStatus}"? This is an administrative override.`,
      )
    )
      return;

    try {
      const res = await updatePlatformOrderStatus(orderId, newStatus);
      if (res && res.success !== false) {
        toast.success(`Order status updated to ${newStatus}`);
        setOrders((prev) =>
          prev.map((order) =>
            order._id === orderId ? { ...order, status: newStatus } : order,
          ),
        );
      } else {
        toast.error(`Failed to update: ${res?.message || "Error"}`);
      }
    } catch (error) {
      console.error("Error updating order:", error);
      toast.error("An error occurred");
    }
  };

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered":
        return "bg-primary/10 text-primary border-primary/20";
      case "processing":
      case "accepted":
        return "bg-primary/10 text-primary border-primary/20";
      case "shipped":
        return "bg-primary/10 text-primary border-primary/20";
      case "pending":
        return "bg-surface-container-high text-on-surface-variant border-outline-variant";
      case "disputed":
        return "bg-error/10 text-error border-error/20";
      case "cancelled":
      case "rejected":
        return "bg-surface-container-high text-on-surface-variant border-outline/20";
      default:
        return "bg-surface-container-high text-on-surface-variant border-outline/20";
    }
  };

  return (
    <div className="space-y-8 mt-6 pb-12 text-on-surface max-w-6xl mx-auto px-4 sm:px-0">
      <DashboardHeading
        title="Platform Orders"
        description="Monitor all transactions, track fulfillment statuses, and resolve buyer-seller disputes."
      />

      {/* 🔍 Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-surface-container-lowest border border-outline-variant p-4 rounded-xl ">
        <div className="relative flex items-center col-span-1 md:col-span-2">
          <span className="absolute left-4 text-outline">
            <FontAwesomeIcon icon={faSearch} className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search orders by Order ID or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-11 pl-11 pr-4 rounded-xl border border-outline-variant bg-surface-container-low text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors"
          />
        </div>

        <div className="relative flex items-center">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full h-11 px-4 rounded-xl border border-outline-variant bg-surface-container-low text-on-surface focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="disputed">Disputed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* 📋 Orders Table */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <span className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></span>
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16 bg-surface-container-lowest border border-outline-variant rounded-2xl">
          <p className="text-on-surface-variant text-lg">
            No orders found matching the criteria.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto border border-outline-variant bg-surface-container-lowest rounded-2xl ">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-low text-on-surface-variant text-xs font-semibold ">
                <th className="p-4 sm:p-5">Order ID & Date</th>
                <th className="p-4">Transaction Details</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Current Status</th>
                <th className="p-4 text-right">Admin Override</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/60 text-sm">
              {orders.map((order) => (
                <tr
                  key={order._id}
                  className="hover:bg-surface-container-high transition-colors"
                >
                  <td className="p-4 sm:p-5">
                    <div className="tabular-nums font-semibold text-primary">
                      #{order._id.substring(0, 8).toUpperCase()}
                    </div>
                    <div className="text-xs text-outline mt-1">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </div>
                  </td>

                  <td className="p-4">
                    <div className="font-medium text-on-surface truncate max-w-[200px]">
                      {order.productTitle}
                    </div>
                    <div className="text-xs text-on-surface-variant mt-1">
                      Buyer:{" "}
                      <span className="text-on-surface-variant">
                        {order.buyerEmail}
                      </span>
                    </div>
                    <div className="text-xs text-on-surface-variant">
                      Seller:{" "}
                      <span className="text-on-surface-variant">
                        {order.sellerEmail}
                      </span>
                    </div>
                  </td>

                  <td className="p-4 tabular-nums font-semibold text-primary">
                    ৳ {order.price?.toLocaleString()}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-2.5 py-1 text-xs rounded-full border font-semibold ${getStatusBadge(
                        order.status,
                      )}`}
                    >
                      {order.status || "Pending"}
                    </span>
                  </td>

                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-1.5">
                      <select
                        onChange={(e) => {
                          if (e.target.value) {
                            handleStatusUpdate(order._id, e.target.value);
                            e.target.value = ""; // Reset select after action
                          }
                        }}
                        className="text-xs bg-surface-container-lowest border border-outline-variant text-on-surface-variant rounded-lg px-2 py-1.5 focus:outline-none focus:border-primary cursor-pointer hover:bg-surface-container-high transition-colors"
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Action...
                        </option>
                        <option value="processing">Force Process</option>
                        <option value="cancelled">Force Cancel</option>
                        <option value="disputed">Mark Disputed</option>
                        <option value="delivered">Mark Delivered</option>
                      </select>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
