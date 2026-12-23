"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Listing = {
  _id: string;
  title: string;
  description: string;
  price: number;
  condition: string;
  images: string[];
  location: string;
  status: string;
  createdAt: string;
};

export default function SellerListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchListings = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please login to view your listings.");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/listings/my-listings`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load listings.");
      }

      setListings(result.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const deleteListing = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this listing?"
    );

    if (!confirmed) return;

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/listings/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete listing.");
      }

      setListings((previous) =>
        previous.filter((listing) => listing._id !== id)
      );

      alert("Listing deleted successfully!");
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "APPROVED":
        return "bg-green-100 text-green-700";
      case "PENDING":
        return "bg-amber-100 text-amber-700";
      case "REJECTED":
        return "bg-red-100 text-red-700";
      case "SOLD":
        return "bg-[#f3e7df] text-[#9c4526]";
      default:
        return "bg-[#f3e7df] text-[#62534b]";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf7f4]">
        <p className="text-lg font-semibold text-[#9c4526]">
          Loading Your Listings...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf7f4] px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-bold text-[#9c4526]">
              SELLER PANEL
            </p>

            <h1 className="text-3xl font-extrabold text-[#30231e]">
              My Listings
            </h1>

            <p className="mt-2 text-[#8b7b72]">
              Manage all your products in one place.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/seller/dashboard"
              className="rounded-xl border border-[#ead6cc] bg-white px-5 py-3 font-semibold text-[#62534b] transition hover:border-[#9c4526] hover:text-[#9c4526]"
            >
              Back to Dashboard
            </Link>

            <Link
             href="/seller/dashboard/listings/create"
              className="rounded-xl bg-[#9c4526] px-5 py-3 font-semibold text-white shadow-md transition hover:bg-[#602b1b]"
            >
              + Add New Listing
            </Link>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}

        {/* Statistics */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Total Listings",
              value: listings.length,
              color: "text-[#30231e]",
            },
            {
              label: "Approved",
              value: listings.filter(
                (item) => item.status === "APPROVED"
              ).length,
              color: "text-green-600",
            },
            {
              label: "Pending",
              value: listings.filter(
                (item) => item.status === "PENDING"
              ).length,
              color: "text-amber-500",
            },
            {
              label: "Rejected",
              value: listings.filter(
                (item) => item.status === "REJECTED"
              ).length,
              color: "text-red-500",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm"
            >
              <p className="text-sm font-medium text-[#8b7b72]">
                {stat.label}
              </p>

              <h2
                className={`mt-3 text-3xl font-extrabold ${stat.color}`}
              >
                {stat.value}
              </h2>
            </div>
          ))}
        </div>

        {/* Product Listings */}
        <div className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="mb-7 text-2xl font-bold text-[#30231e]">
            Your Products
          </h2>

          {listings.length === 0 ? (
            <div className="rounded-xl bg-[#faf7f4] py-16 text-center">
              <p className="text-4xl">📦</p>

              <h3 className="mt-4 text-xl font-bold text-[#30231e]">
                No Listings Yet
              </h3>

              <p className="mt-2 text-sm text-[#8b7b72]">
                Start selling by adding your first product.
              </p>

              <Link
                href="/seller/dashboard/listings/create"
                className="mt-6 inline-block rounded-xl bg-[#9c4526] px-6 py-3 font-semibold text-white hover:bg-[#602b1b]"
              >
                Add Your First Product
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              {listings.map((listing) => (
                <div
                  key={listing._id}
                  className="flex flex-col gap-5 rounded-2xl border border-[#ead6cc] p-5 transition hover:border-[#9c4526] md:flex-row md:items-center"
                >
                  {/* Product Image */}
                  {listing.images?.[0] ? (
                    <img
                      src={listing.images[0]}
                      alt={listing.title}
                      className="h-32 w-full rounded-xl object-cover md:w-36"
                    />
                  ) : (
                    <div className="flex h-32 w-full items-center justify-center rounded-xl bg-[#9c4526] text-4xl md:w-36">
                      📦
                    </div>
                  )}

                  {/* Product Information */}
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-[#30231e]">
                      {listing.title}
                    </h3>

                    <p className="mt-1 text-sm text-[#8b7b72]">
                      {listing.condition} · {listing.location}
                    </p>

                    <p className="mt-2 text-xl font-extrabold text-[#9c4526]">
                      ৳{listing.price?.toLocaleString()}
                    </p>

                    <span
                      className={`mt-3 inline-block rounded-full px-4 py-1.5 text-xs font-bold ${getStatusStyle(
                        listing.status
                      )}`}
                    >
                      {listing.status}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3">
                    {listing.status === "PENDING" && (
                      <Link
                        href={`/seller/dashboard/listings/edit/${listing._id}`}
                        className="rounded-xl bg-[#9c4526] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#602b1b]"
                      >
                        Edit
                      </Link>
                    )}

                    <button
                      onClick={() => deleteListing(listing._id)}
                      className="rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

