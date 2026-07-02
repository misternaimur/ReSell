/** @format */
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Button } from "@heroui/react";
import { useSession } from "@/lib/auth-client";
import { uploadImage } from "@/utils/uploadImage";

export default function ProfilePage() {
  const router = useRouter();
  const { data: session } = useSession();

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  // Load Profile
  useEffect(() => {
    if (!session) return;
    if (!session.user?.email) {
      router.push("/auth/login");
      return;
    }

    const fetchProfile = async () => {
      try {
        setLoading(true);
        const email = encodeURIComponent(session.user.email);
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/users/profile?email=${email}`,
          {
            method: "GET",
            credentials: "include",
          },
        );

        if (!res.ok) throw new Error("Failed to load profile");

        const data = await res.json();
        if (data.success) {
          setName(data.user?.name || "");
          setImage(data.user?.image || "");
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [session, router]);

  // Save Profile
  const handleSave = async () => {
    try {
      setSaving(true);
      setMessage("");
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/users/profile`,
        {
          method: "PUT",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: session.user.email, name, image }),
        },
      );

      const data = await res.json();
      if (res.ok && data.success) {
        setMessage("Profile updated successfully.");
      } else {
        setMessage(data.message || "Failed to update profile.");
      }
    } catch (err) {
      setMessage("Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploading(true);
      const imageUrl = await uploadImage(file);
      if (imageUrl) setImage(imageUrl);
    } catch (err) {
      setMessage("Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  if (loading)
    return <div className="p-8 animate-pulse space-y-4">...Loading</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl p-6"
    >
      <h1 className="text-3xl font-bold mb-8">Profile Settings</h1>
      <div className="bg-white rounded-2xl shadow-sm border p-6 space-y-6">
        <div className="flex items-center gap-5">
          <div className="relative w-24 h-24 rounded-full overflow-hidden border">
            {image ? (
              <Image
                src={image}
                alt="Profile"
                fill
                sizes="96px"
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-primary text-white text-3xl font-bold">
                {name?.charAt(0)?.toUpperCase() || "U"}
              </div>
            )}
          </div>
          <div>
            <h2 className="font-bold text-lg">{name || "User"}</h2>
            <p className="text-sm text-gray-500">{session?.user?.email}</p>
          </div>
        </div>

        <div>
          <label className="block mb-2 font-semibold">Full Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-xl p-3 outline-none"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">Profile Image</label>
          <input
            type="file"
            accept="image/*"
            disabled={uploading}
            onChange={handleImageUpload}
          />
        </div>

        <Button
          onClick={handleSave}
          isDisabled={saving || uploading}
          className="bg-primary text-white"
        >
          {saving ? "Saving..." : "Save Changes"}
        </Button>

        {message && (
          <p
            className={
              message.includes("success") ? "text-green-600" : "text-red-500"
            }
          >
            {message}
          </p>
        )}
      </div>
    </motion.div>
  );
}
