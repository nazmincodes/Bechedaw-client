"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SellerApplyPage() {
  const router = useRouter();

  const [businessName, setBusinessName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/seller-applications`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            businessName,
            phone,
            address,
            description,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to submit application."
        );
      }

      setSuccess(
        "Your seller application has been submitted successfully!"
      );

      setBusinessName("");
      setPhone("");
      setAddress("");
      setDescription("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf7f4] px-4 py-12">
      <div className="mx-auto max-w-3xl">

        {/* Header */}
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="text-2xl font-extrabold text-white"
          >
            Bechedaw
          </Link>

          <h1 className="mt-8 text-3xl font-extrabold text-[#30231e] sm:text-4xl">
            Become a Seller
          </h1>

          <p className="mt-3 text-[#8b7b72]">
            Complete the form below to apply for a seller account.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-3xl border border-[#ead6cc] bg-white p-6 shadow-lg sm:p-10">

          <div className="mb-8 rounded-2xl bg-[#9c4526] p-5">
            <h2 className="font-bold text-white">
              Seller Application
            </h2>

            <p className="mt-2 text-sm leading-6 text-white">
              Provide your business information. Our admin team will
              review your application before activating your seller account.
            </p>
          </div>

          {error && (
            <div className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 rounded-xl bg-green-50 p-4 text-sm text-green-700">
              {success}
              <p className="mt-2 font-medium">
                Please wait for admin approval.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Business Name */}
            <div>
              <label className="mb-2 block text-sm font-bold text-[#62534b]">
                Business Name
              </label>

              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Enter your business name"
                required
                className="w-full rounded-xl border border-[#ead6cc] px-4 py-3 text-[#30231e] outline-none transition focus:border-[#9c4526] focus:ring-2 focus:ring-[#9c4526]"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="mb-2 block text-sm font-bold text-[#62534b]">
                Phone Number
              </label>

              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your phone number"
                required
                className="w-full rounded-xl border border-[#ead6cc] px-4 py-3 text-[#30231e] outline-none transition focus:border-[#9c4526] focus:ring-2 focus:ring-[#9c4526]"
              />
            </div>

            {/* Address */}
            <div>
              <label className="mb-2 block text-sm font-bold text-[#62534b]">
                Business Address
              </label>

              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your business address"
                required
                className="w-full rounded-xl border border-[#ead6cc] px-4 py-3 text-[#30231e] outline-none transition focus:border-[#9c4526] focus:ring-2 focus:ring-[#9c4526]"
              />
            </div>

            {/* Description */}
            <div>
              <label className="mb-2 block text-sm font-bold text-[#62534b]">
                Business Description
              </label>

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell us about your business..."
                rows={5}
                required
                className="w-full resize-none rounded-xl border border-[#ead6cc] px-4 py-3 text-[#30231e] outline-none transition focus:border-[#9c4526] focus:ring-2 focus:ring-[#9c4526]"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-[#9c4526] to-[#602b1b] py-4 font-bold text-white shadow-lg shadow-[#9c4526] transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Submitting..." : "Submit Application →"}
            </button>

            <Link
              href="/"
              className="block text-center text-sm font-semibold text-[#8b7b72] transition hover:text-white"
            >
              Back to Home
            </Link>

          </form>
        </div>
      </div>
    </div>
  );
}

