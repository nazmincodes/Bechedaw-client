"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function ProfilePage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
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
        const response = await fetch(`${API_URL}/api/users/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load profile");
        }

        const user = result.data;

        setName(user.name || "");
        setEmail(user.email || "");
        setPhone(user.phone || "");
        setAddress(user.address || "");
        setProfileImage(user.profileImage || "");
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [router]);

  // Upload Profile Image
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
        err instanceof Error ? err.message : "Image upload failed"
      );
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  };

  // Update Profile Information
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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

      const response = await fetch(`${API_URL}/api/users/me`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          phone,
          address,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to update profile");
      }

      const savedUser = localStorage.getItem("user");

      if (savedUser) {
        const user = JSON.parse(savedUser);

        localStorage.setItem(
          "user",
          JSON.stringify({
            ...user,
            name: result.data.name,
            profileImage: result.data.profileImage || profileImage,
          })
        );

        window.dispatchEvent(new Event("auth-change"));
      }

      setSuccess("Profile updated successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#ead6cc] bg-white px-4 py-3 text-sm text-[#30231e] outline-none focus:border-[#9c4526] dark:border-white/10 dark:bg-[#211a17] dark:text-white";

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading profile...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#fff9f5] px-4 py-10 dark:bg-[#171210]">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/dashboard"
          className="text-sm font-semibold text-[#9c4526]"
        >
          ← Back to Dashboard
        </Link>

        <div className="mt-6 rounded-3xl border border-[#ead6cc] bg-white p-6 shadow-lg dark:border-white/10 dark:bg-[#211a17] sm:p-8">
          <h1 className="text-3xl font-black text-[#30231e] dark:text-white">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-[#8b7b72]">
            Manage your personal information.
          </p>

          {/* Profile Image */}
          <div className="my-8 flex flex-col items-center">
            {profileImage ? (
              <img
                src={profileImage}
                alt="Profile"
                className="h-28 w-28 rounded-full border-4 border-[#ead6cc] object-cover"
              />
            ) : (
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#78351e] to-[#c58f78] text-4xl font-bold text-white">
                {name.charAt(0).toUpperCase() || "U"}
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
            <div>
              <label className="mb-2 block text-sm font-semibold dark:text-white">
                Full Name
              </label>

              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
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

            <div>
              <label className="mb-2 block text-sm font-semibold dark:text-white">
                Phone Number
              </label>

              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold dark:text-white">
                Address
              </label>

              <textarea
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