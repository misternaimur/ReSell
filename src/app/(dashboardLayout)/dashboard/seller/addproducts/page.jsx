/** @format */
"use client";

import { useState } from "react";
import Image from "next/image";
import DashboardHeading from "@/components/DashboardHeading";
import { addProduct } from "@/lib/api/sellerActions";
import { CloudArrowUpIn, Archive, Hashtag, Link } from "@gravity-ui/icons";
import { uploadImage } from "@/utils/uploadImage";
import { toast } from "react-toastify";
// 💡 ফিক্স: সেশন থেকে লগইন করা ইউজারের ইমেইল বের করার জন্য হুক ইম্পোর্ট করা হলো
import { useSession } from "@/lib/auth-client";

const AddProductPage = () => {
  // 💡 সেশন ডেটা নেওয়া হচ্ছে
  const { data: session } = useSession();

  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [imageMethod, setImageMethod] = useState("upload");
  const [uploading, setUploading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    condition: "",
    price: "",
    stock: "",
    image: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const imageUrl = await uploadImage(file);

      if (!imageUrl) {
        toast.error("Image upload failed.");
        return;
      }

      setFormData((prev) => ({
        ...prev,
        image: imageUrl,
      }));

      toast.success("Product image uploaded successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const categories = [
    "Electronics",
    "Gadgets",
    "Fashion",
    "Home Appliances",
    "Automobiles",
  ];
  const conditions = ["Used", "Like New", "Refurbished"];

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 💡 সিকিউরিটি চেক: ইউজার লগইন না থাকলে সাবমিট করতে দেবে না
    if (!session?.user?.email) {
      toast.error("❌ Please log in first to add a product!");
      return;
    }

    if (!formData.image) {
      toast.warn("❌ Please upload an image or provide a web URL first!");
      return;
    }

    setLoading(true);

    const productSubmitData = {
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      // এখন নিশ্চিতভাবে লগইন করা ইউজারের ডাইনামিক ইমেইলটি ডাটাবেজে যাবে
      sellerEmail: session.user.email,
    };

    try {
      const data = await addProduct(productSubmitData);

      if (data.success || data._id) {
        toast.success("🎉 Product published successfully!");
        setIsSuccess(true);

        setFormData({
          title: "",
          description: "",
          category: "",
          condition: "",
          price: "",
          stock: "",
          image: "",
        });

        setTimeout(() => {
          setIsSuccess(false);
        }, 3000);
      } else {
        toast.error(
          `❌ Failed to add product: ${data.message || "Unknown error"}`,
        );
      }
    } catch (error) {
      console.error("Error adding product:", error);
      toast.error("❌ Something went wrong while connecting to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 mt-6 pb-12 text-on-surface max-w-4xl mx-auto px-4 sm:px-0">
      <DashboardHeading
        title="Add New Product"
        description="List a new item for sale on NaiSell. Fill in the product details, set your price, and start earning."
      />

      <form onSubmit={handleSubmit}>
        <div
          className={`bg-surface-container-lowest p-6 sm:p-8 rounded-2xl space-y-6 transition-colors duration-700 ease-out border ${
            isSuccess ? "border-primary" : "border-outline-variant "
          }`}
        >
          <div className="space-y-2">
            <label className="text-xs font-semibold text-on-surface-variant block">
              Image Selection Method
            </label>
            <div className="grid grid-cols-2 gap-2 bg-surface-container-low p-1 rounded-xl border border-outline-variant max-w-xs">
              <button
                type="button"
                onClick={() => {
                  setImageMethod("upload");
                  setFormData((prev) => ({ ...prev, image: "" }));
                }}
                className={`flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  imageMethod === "upload"
                    ? "bg-primary/20 text-primary border border-primary/30 "
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                <CloudArrowUpIn className="w-3.5 h-3.5" />
                Local Upload
              </button>
              <button
                type="button"
                onClick={() => {
                  setImageMethod("url");
                  setFormData((prev) => ({ ...prev, image: "" }));
                }}
                className={`flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  imageMethod === "url"
                    ? "bg-primary/20 text-primary border border-primary/30 "
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                <Link className="w-3.5 h-3.5" />
                Web URL
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-on-surface-variant block">
              Product Image
            </label>

            {imageMethod === "upload" ? (
              <div className="group flex flex-col items-center justify-center border-2 border-dashed border-outline-variant hover:border-primary/50 bg-surface-container-low rounded-2xl p-6 transition-colors duration-300 relative min-h-40">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />

                {formData.image ? (
                  <div className="flex flex-col items-center gap-3">
                    <Image
                      src={formData.image || "/avatar-placeholder.png"}
                      alt="Product Preview"
                      width={96}
                      height={96}
                      unoptimized
                      className="w-24 h-24 object-cover rounded-xl border border-outline-variant "
                    />
                    <span className="text-xs text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20">
                      Image Selected (Click to change)
                    </span>
                  </div>
                ) : (
                  <>
                    <CloudArrowUpIn className="text-outline group-hover:text-primary transition-colors mb-3 w-8 h-8" />
                    <p className="text-sm text-on-surface-variant text-center">
                      Click to browse or drag and drop your product image
                    </p>
                    <span className="text-xs text-outline mt-1">
                      Supports PNG, JPG, JPEG (Max 2MB)
                    </span>
                  </>
                )}
              </div>
            ) : (
              <div className="group flex flex-col items-center justify-center border-2 border-dashed border-outline-variant hover:border-primary/50 bg-surface-container-low rounded-2xl p-6 transition-colors duration-300 gap-4">
                <div className="flex items-center gap-2 text-on-surface-variant text-sm">
                  <Link className="w-4 h-4 text-outline" />
                  <span>
                    Provide a high-quality direct URL for your product image
                  </span>
                </div>

                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  required={imageMethod === "url"}
                  className="w-full max-w-md h-11 px-4 rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors tabular-nums text-sm"
                />

                {formData.image && (
                  <div className="w-20 h-20 relative border border-outline-variant  rounded-xl overflow-hidden mt-2">
                    <Image
                      src={formData.image || "/avatar-placeholder.png"}
                      alt="URL Preview"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-on-surface-variant block">
              Product Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., iPhone 13 Pro Max"
              required
              className="w-full h-11 px-4 rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-on-surface-variant block">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the product features, specifications..."
              required
              rows={4}
              className="w-full p-4 rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors resize-y min-h-25"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-on-surface-variant block">
                Category
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-4 text-outline">
                  <Hashtag className="w-4 h-4" />
                </span>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full h-11 pl-11 pr-4 rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
                >
                  <option value="" disabled hidden>
                    Select Category
                  </option>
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
                <span className="absolute right-4 text-outline pointer-events-none">
                  ▼
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-on-surface-variant block">
                Condition
              </label>
              <div className="relative flex items-center">
                <select
                  name="condition"
                  value={formData.condition}
                  onChange={handleChange}
                  required
                  className="w-full h-11 px-4 rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
                >
                  <option value="" disabled hidden>
                    Select Condition
                  </option>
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
                <span className="absolute right-4 text-outline pointer-events-none">
                  ▼
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-on-surface-variant block">
                Price (BDT)
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-4 text-outline text-sm font-semibold">
                  ৳
                </span>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0.00"
                  required
                  className="w-full h-11 pl-10 pr-4 rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-on-surface-variant block">
                Stock Quantity
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-4 text-outline">
                  <Archive className="w-4 h-4" />
                </span>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  placeholder="Available Stock"
                  required
                  className="w-full h-11 pl-11 pr-4 rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={loading || uploading}
              className="flex items-center gap-2 bg-primary disabled:opacity-50 text-on-primary font-semibold px-8 h-12 rounded-xl  transition-colors duration-300 cursor-pointer"
            >
              {loading
                ? "Publishing Listing..."
                : uploading
                  ? "Uploading Image..."
                  : "Publish Product"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddProductPage;
