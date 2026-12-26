"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function SellerProfilePage() {
  const router = useRouter();

  const [businessName, setBusinessName] = useState("");
  const [description, setDescription] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [profileImage, setProfileImage] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const response = await fetch(
          `${API_URL}/api/seller-applications/me`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || "Failed to load seller profile"
          );
        }

        const application = result.data.application;
        const user = result.data.user;

        setBusinessName(application.businessName || "");
        setDescription(application.description || "");
        setPhone(application.phone || "");
        setAddress(application.address || "");

        setName(user?.name || "");
        setEmail(user?.email || "");
        setProfileImage(user?.profileImage || "");
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [router]);

  // Upload Seller Profile Image
  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setError("");
    setSuccess("");

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Only JPG, PNG and WEBP images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    setUploadingImage(true);

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/login");
        return;
      }

      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch(
        `${API_URL}/api/users/profile-image`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Image upload failed");
      }

      const imageUrl = result.data.profileImage;

      setProfileImage(imageUrl);

      const savedUser = localStorage.getItem("user");

      if (savedUser) {
        const user = JSON.parse(savedUser);

        localStorage.setItem(
          "user",
          JSON.stringify({
            ...user,
            profileImage: imageUrl,
          })
        );

        window.dispatchEvent(new Event("auth-change"));
      }

      setSuccess("Profile image uploaded successfully!");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Image upload failed"
      );
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/login");
        return;
      }

      const response = await fetch(
        `${API_URL}/api/seller-applications/me`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            businessName,
            description,
            phone,
            address,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to update seller profile"
        );
      }

      setSuccess("Seller profile updated successfully!");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#ead6cc] bg-white px-4 py-3 text-sm text-[#30231e] outline-none focus:border-[#9c4526] dark:border-white/10 dark:bg-[#211a17] dark:text-white";

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fff9f5] dark:bg-[#171210]">
        <p className="font-semibold text-[#9c4526]">
          Loading seller profile...
        </p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#fff9f5] px-4 py-10 dark:bg-[#171210]">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/seller/dashboard"
          className="text-sm font-semibold text-[#9c4526]"
        >
          ← Back to Seller Dashboard
        </Link>

        <div className="mt-6 rounded-3xl border border-[#ead6cc] bg-white p-6 shadow-lg dark:border-white/10 dark:bg-[#211a17] sm:p-8">
          <h1 className="text-3xl font-black text-[#30231e] dark:text-white">
            Seller Profile
          </h1>

          <p className="mt-2 text-sm text-[#8b7b72]">
            Manage your business and personal information.
          </p>

          {/* Profile Image */}
          <div className="my-8 flex flex-col items-center">
            {profileImage ? (
              <img
                src={profileImage}
                alt="Seller Profile"
                className="h-28 w-28 rounded-full border-4 border-[#ead6cc] object-cover"
              />
            ) : (
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#78351e] to-[#c58f78] text-4xl font-bold text-white">
                {name.charAt(0).toUpperCase() || "S"}
              </div>
            )}

            <label className="mt-4 cursor-pointer rounded-xl bg-[#9c4526] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#78351e]">
              {uploadingImage ? "Uploading..." : "Change Profile Photo"}

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageUpload}
                disabled={uploadingImage}
                className="hidden"
              />
            </label>

            <p className="mt-2 text-xs text-[#8b7b72]">
              JPG, PNG or WEBP · Maximum 5 MB
            </p>
          </div>

          {error && (
            <p className="mb-4 rounded-xl bg-red-100 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {success && (
            <p className="mb-4 rounded-xl bg-green-100 p-3 text-sm text-green-700">
              {success}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Personal Information */}
            <div className="border-b border-[#ead6cc] pb-3 dark:border-white/10">
              <h2 className="text-lg font-bold text-[#9c4526]">
                Personal Information
              </h2>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold dark:text-white">
                Owner Name
              </label>

              <input
                value={name}
                disabled
                className={`${inputClass} opacity-60`}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold dark:text-white">
                Email
              </label>

              <input
                value={email}
                disabled
                className={`${inputClass} opacity-60`}
              />
            </div>

            {/* Business Information */}
            <div className="border-b border-[#ead6cc] pb-3 pt-4 dark:border-white/10">
              <h2 className="text-lg font-bold text-[#9c4526]">
                Business Information
              </h2>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold dark:text-white">
                Business Name
              </label>

              <input
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold dark:text-white">
                Business Description
              </label>

              <textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold dark:text-white">
                Contact Information
              </label>

              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold dark:text-white">
                Business Address
              </label>

              <textarea
                required
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-xl bg-gradient-to-r from-[#78351e] to-[#9c4526] px-5 py-3 font-bold text-white transition hover:opacity-90 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}