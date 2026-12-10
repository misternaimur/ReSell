/** @format */
"use client";
import { serverMutation } from "@/lib/api/server";
import { useEffect, useState, useCallback } from "react";
import { useSession } from "@/lib/auth-client";
import Image from "next/image";
import DashboardHeading from "@/components/DashboardHeading";
import { Magnifier, TrashBin, Pencil, Hashtag, Xmark } from "@gravity-ui/icons";

const MyProductsPage = () => {
  const { data: session } = useSession();
  const sellerEmail = session?.user?.email || "";

  // Live DB States
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");

  // Pagination State
  const ITEMS_PER_PAGE = 8;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
  const paginatedProducts = products.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  // Edit Modal States
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [updateLoading, setUpdateLoading] = useState(false);

  // ক্যাটাগরি এবং কন্ডিশন অপশনস
  const categories = [
    "Electronics",
    "Gadgets",
    "Fashion",
    "Home Appliances",
    "Automobiles",
    "Vehicles",
    "Furniture",
  ];
  const conditions = ["Used", "Like New", "Refurbished", "Good", "Pristine"];

  // 🔄 [READ] - ব্যাকএন্ড API থেকে ডেটা ফেচ করা
  const fetchProducts = useCallback(async () => {
    if (!sellerEmail) {
      setProducts([]);
      setLoading(false);
      return;
    }

    try {
      const baseUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

      const queryParams = new URLSearchParams({
        email: sellerEmail,
        search: search.trim(),
        category,
        condition,
      });

      const response = await fetch(`${baseUrl}/api/products?${queryParams}`);
      if (!response.ok) {
        throw new Error("Failed to fetch products from server");
      }

      const res = await response.json();

      // ডাটা সেট করার স্ট্রাকচার চেক
      if (res && Array.isArray(res)) {
        setProducts(res);
      } else if (res && Array.isArray(res.products)) {
        setProducts(res.products);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.error("Error fetching products from API:", error);
    } finally {
      setLoading(false);
    }
  }, [sellerEmail, search, category, condition]);

  // সার্চ এবং ফিল্টার হ্যান্ডলার (আপনার তৈরি করা লজিক)
  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
    setLoading(true);
  };

  const handleCategoryChange = (value) => {
    setCategory(value);
    setCurrentPage(1);
    setLoading(true);
  };

  const handleConditionChange = (value) => {
    setCondition(value);
    setCurrentPage(1);
    setLoading(true);
  };

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      if (!sellerEmail) {
        setProducts([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const baseUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
        const queryParams = new URLSearchParams({
          email: sellerEmail,
          search: search.trim(),
          category,
          condition,
        });

        const response = await fetch(`${baseUrl}/api/products?${queryParams}`);
        const res = await response.json();

        if (isMounted) {
          setProducts(Array.isArray(res) ? res : res?.products || []);
        }
      } catch (error) {
        console.error("Error:", error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };

    // এখানে কোনো ফাংশন থাকবে না, শুধু ভেরিয়েবলগুলো থাকবে:
  }, [sellerEmail, search, category, condition]);
  // 🗑️ [DELETE] - API-তে ডিলিট রিকোয়েস্ট
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product permanently from the database?",
    );
    if (!confirmDelete) return;

    try {
      const baseUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const response = await fetch(`${baseUrl}/api/products/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("🎉 Product deleted successfully!");
        setProducts((prev) => {
          const updatedProducts = prev.filter((product) => product._id !== id);
          // ডিলিট করার পর কারেন্ট পেজ যদি আইটেমহীন হয়ে পড়ে তবে পেজ এক ধাপ পেছনে নিয়ে যাবে
          const nextTotalPages = Math.ceil(
            updatedProducts.length / ITEMS_PER_PAGE,
          );
          if (currentPage > nextTotalPages && nextTotalPages > 0) {
            setCurrentPage(nextTotalPages);
          }
          return updatedProducts;
        });
      } else {
        alert("❌ Failed to delete product from server.");
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("❌ Operation failed. Could not connect to API.");
    }
  };

  // 📝 [UPDATE] - মোডাল ওপেন ও চেঞ্জ হ্যান্ডলার
  const openEditModal = (product) => {
    setEditingProduct({ ...product });
    setIsEditModalOpen(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditingProduct((prev) => ({ ...prev, [name]: value }));
  };

  // 🚀 [UPDATE] - API-তে এডিটেড ডেটা সাবমিট করা
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    setUpdateLoading(true);

    try {
      const payload = {
        title: editingProduct.title,
        description: editingProduct.description,
        category: editingProduct.category,
        condition: editingProduct.condition,
        price: Number(editingProduct.price),
        stock: Number(editingProduct.stock),
        image: editingProduct.image || "",
        images: editingProduct.images || [],
      };

      const response = await serverMutation(
        `api/products/${editingProduct._id}`,
        "PUT",
        payload,
      );

      if (response && response.success !== false) {
        alert("🎉 Product info updated successfully in Database!");
        setIsEditModalOpen(false);

        // ফ্রন্টএন্ডে রিয়েল-টাইমে স্টেট আপডেট
        setProducts((prev) =>
          prev.map((p) =>
            p._id === editingProduct._id ? { ...p, ...payload } : p,
          ),
        );
      } else {
        alert(`❌ Update failed: ${response?.message || "Server Error"}`);
      }
    } catch (error) {
      console.error("Error updating product:", error);
      alert("❌ Something went wrong while saving updates.");
    } finally {
      setUpdateLoading(false);
    }
  };

  const getProductImage = (product) => {
    if (product.image && typeof product.image === "string") {
      return product.image;
    }
    if (
      product.images &&
      Array.isArray(product.images) &&
      product.images.length > 0
    ) {
      return product.images[0];
    }
    return null;
  };

  if (!sellerEmail && loading) {
    return (
      <div className="flex justify-center items-center py-20 text-on-surface">
        <span className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></span>
        <span className="ml-3 text-on-surface-variant">
          Checking authorization...
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-8 mt-6 pb-12 text-on-surface max-w-6xl mx-auto px-4 sm:px-0">
      <DashboardHeading
        title="My products"
        description="Manage all products created by you. View, search, filter, edit or delete items instantly."
      />

      {/* 🔍 সার্চ এবং ফিল্টার কন্ট্রোলার */}
      {/* সার্চ ইনপুট */}
      <input
        type="text"
        placeholder="Search products by title..."
        value={search}
        onChange={(e) => handleSearchChange(e.target.value)} // এখানে আপডেট হয়েছে
        className="..."
      />

      {/* ক্যাটাগরি সিলেক্ট */}
      <select
        value={category}
        onChange={(e) => handleCategoryChange(e.target.value)} // এখানে আপডেট হয়েছে
        className="..."
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option
            key={cat}
            value={cat}
            className="bg-surface-container-lowest text-on-surface"
          >
            {cat}
          </option>
        ))}
      </select>

      {/* কন্ডিশন সিলেক্ট */}
      <select
        value={condition}
        onChange={(e) => handleConditionChange(e.target.value)} // এখানে আপডেট হয়েছে
        className="..."
      >
        <option value="">All Conditions</option>
        {conditions.map((cond) => (
          <option
            key={cond}
            value={cond}
            className="bg-surface-container-lowest text-on-surface"
          >
            {cond}
          </option>
        ))}
      </select>

      {/* 📦 ডাটা টেবিল */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <span className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></span>
          <span className="ml-3 text-on-surface-variant">
            Loading products from API...
          </span>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-16 bg-surface-container-lowest border border-outline-variant rounded-2xl">
          <p className="text-on-surface-variant text-lg">
            No products found matching the criteria.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto border border-outline-variant bg-surface-container-lowest rounded-2xl ">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-low text-on-surface-variant text-xs font-semibold ">
                <th className="p-4 sm:p-5">Product details</th>
                <th className="p-4">Category</th>
                <th className="p-4">Condition</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/60 text-sm">
              {paginatedProducts.map((product) => {
                const imgUrl = getProductImage(product);
                return (
                  <tr
                    key={product._id}
                    className="hover:bg-surface-container-high transition-colors"
                  >
                    <td className="p-4 sm:p-5 flex items-center gap-4">
                      <div className="w-12 h-12 relative rounded-xl border border-outline-variant overflow-hidden flex-shrink-0 bg-surface-container-low">
                        {imgUrl ? (
                          <Image
                            src={imgUrl}
                            alt={product.title}
                            width={48}
                            height={48}
                            unoptimized
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-xs text-outline">
                            No Image
                          </div>
                        )}
                      </div>
                      <div className="max-w-xs truncate font-semibold text-on-surface">
                        {product.title}
                      </div>
                    </td>

                    <td className="p-4 text-on-surface-variant">
                      {product.category}
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 text-xs rounded-full bg-surface-container-high text-on-surface-variant border border-outline-variant">
                        {product.condition}
                      </span>
                    </td>
                    <td className="p-4 tabular-nums font-semibold text-primary">
                      ৳ {product.price}
                    </td>
                    <td className="p-4 tabular-nums text-on-surface-variant">
                      {product.stock} pcs
                    </td>

                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => openEditModal(product)}
                          className="p-2 text-primary hover:bg-primary/10 border border-transparent hover:border-primary/20 rounded-lg transition-colors"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(product._id)}
                          className="p-2 text-error hover:bg-error/10 border border-transparent hover:border-error/20 rounded-lg transition-colors"
                        >
                          <TrashBin className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination Bar */}
      {!loading && totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <p className="text-xs text-outline font-medium">
            Showing{" "}
            <span className="text-on-surface-variant font-semibold">
              {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
              {Math.min(currentPage * ITEMS_PER_PAGE, products.length)}
            </span>{" "}
            of{" "}
            <span className="text-on-surface-variant font-semibold">
              {products.length}
            </span>{" "}
            products
          </p>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="h-9 w-9 flex items-center justify-center rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm font-semibold"
            >
              ‹
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(
                (page) =>
                  page === 1 ||
                  page === totalPages ||
                  Math.abs(page - currentPage) <= 1,
              )
              .reduce((acc, page, idx, arr) => {
                if (idx > 0 && page - arr[idx - 1] > 1) {
                  acc.push("...");
                }
                acc.push(page);
                return acc;
              }, [])
              .map((item, idx) =>
                item === "..." ? (
                  <span
                    key={`ellipsis-${idx}`}
                    className="h-9 w-9 flex items-center justify-center text-outline text-xs select-none"
                  >
                    ···
                  </span>
                ) : (
                  <button
                    key={item}
                    onClick={() => setCurrentPage(item)}
                    className={`h-9 w-9 flex items-center justify-center rounded-xl border text-xs font-semibold transition-colors ${
                      currentPage === item
                        ? "bg-primary border-primary text-on-primary  "
                        : "border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
                    }`}
                  >
                    {item}
                  </button>
                ),
              )}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="h-9 w-9 flex items-center justify-center rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm font-semibold"
            >
              ›
            </button>
          </div>
        </div>
      )}

      {/* 🪟 EDIT MODAL */}
      {isEditModalOpen && editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 ">
          <div className="bg-surface-container-lowest border border-outline-variant w-full max-w-xl rounded-2xl  p-6 sm:p-8 space-y-6 relative text-on-surface">
            <button
              onClick={() => setIsEditModalOpen(false)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface"
            >
              <Xmark className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-semibold border-b border-outline-variant pb-3">
              Edit Product Information
            </h3>

            <form onSubmit={handleUpdateSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-on-surface-variant font-semibold ">
                  Product Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={editingProduct.title}
                  onChange={handleEditChange}
                  required
                  className="w-full h-10 px-4 rounded-xl border border-outline-variant bg-surface-container-low focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-on-surface-variant font-semibold ">
                    Price (BDT)
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={editingProduct.price}
                    onChange={handleEditChange}
                    required
                    className="w-full h-10 px-4 rounded-xl border border-outline-variant bg-surface-container-low focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-on-surface-variant font-semibold ">
                    Stock Qty
                  </label>
                  <input
                    type="number"
                    name="stock"
                    value={editingProduct.stock}
                    onChange={handleEditChange}
                    required
                    className="w-full h-10 px-4 rounded-xl border border-outline-variant bg-surface-container-low focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-on-surface-variant font-semibold ">
                    Category
                  </label>
                  <select
                    name="category"
                    value={editingProduct.category}
                    onChange={handleEditChange}
                    className="w-full h-10 px-4 rounded-xl border border-outline-variant bg-surface-container-low focus:outline-none focus:border-primary transition-colors"
                  >
                    {categories.map((cat) => (
                      <option
                        key={cat}
                        value={cat}
                        className="bg-surface-container-lowest"
                      >
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-on-surface-variant font-semibold ">
                    Condition
                  </label>
                  <select
                    name="condition"
                    value={editingProduct.condition}
                    onChange={handleEditChange}
                    className="w-full h-10 px-4 rounded-xl border border-outline-variant bg-surface-container-low focus:outline-none focus:border-primary transition-colors"
                  >
                    {conditions.map((cond) => (
                      <option
                        key={cond}
                        value={cond}
                        className="bg-surface-container-lowest"
                      >
                        {cond}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-on-surface-variant font-semibold ">
                  Description
                </label>
                <textarea
                  name="description"
                  value={editingProduct.description}
                  onChange={handleEditChange}
                  rows={3}
                  required
                  className="w-full p-3 rounded-xl border border-outline-variant bg-surface-container-low focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="h-10 rounded-lg border border-outline-variant bg-surface-container-low px-5 font-semibold text-on-surface-variant transition-colors hover:text-on-surface"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updateLoading}
                  className="h-10 rounded-lg bg-primary px-6 font-semibold text-on-primary transition-colors hover:bg-primary/90 disabled:opacity-50"
                >
                  {updateLoading ? "Saving changes..." : "Save changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyProductsPage;
