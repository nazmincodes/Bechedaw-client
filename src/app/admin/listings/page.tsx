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
  rejectionReason?: string;
  createdAt: string;
  category?: {
    name: string;
  };
  seller?: {
    name: string;
    email: string;
  };
};

export default function AdminListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("ALL");
  const [search, setSearch] = useState("");
  const [processingId, setProcessingId] = useState("");

  const fetchListings = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please login as Admin.");
      }

      const params = new URLSearchParams();

      params.append("status", status);
      if (search.trim()) {
        params.append("search", search.trim());
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/listings/admin/all?${params.toString()}`,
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
    const timer = setTimeout(() => {
      fetchListings();
    }, 300);

    return () => clearTimeout(timer);
  }, [status, search]);

  const handleApprove = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to approve this listing?"
    );

    if (!confirmed) return;

    try {
      setProcessingId(id);

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/listings/${id}/approve`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Approval failed.");
      }

      alert("Listing approved successfully!");
      await fetchListings();
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setProcessingId("");
    }
  };

  const handleReject = async (id: string) => {
    const rejectionReason = window.prompt(
      "Please enter the reason for rejecting this listing:"
    );

    if (!rejectionReason || !rejectionReason.trim()) return;

    try {
      setProcessingId(id);

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/listings/${id}/reject`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            rejectionReason: rejectionReason.trim(),
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Rejection failed.");
      }

      alert("Listing rejected successfully!");
      await fetchListings();
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setProcessingId("");
    }
  };

  const pendingCount = listings.filter(
    (item) => item.status === "PENDING"
  ).length;

  const approvedCount = listings.filter(
    (item) => item.status === "APPROVED"
  ).length;

  const rejectedCount = listings.filter(
    (item) => item.status === "REJECTED"
  ).length;

  const getStatusStyle = (value: string) => {
    switch (value) {
      case "APPROVED":
        return "bg-green-100 text-green-700";

      case "PENDING":
        return "bg-amber-100 text-amber-700";

      case "REJECTED":
        return "bg-red-100 text-red-700";

      case "SOLD":
        return "bg-blue-100 text-blue-700";

      default:
        return "bg-[#f3e7df] text-[#62534b]";
    }
  };

  if (loading && listings.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf7f4]">
        <p className="text-lg font-semibold text-[#62534b]">
          Loading listings...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf7f4] px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-[#9c4526]">
              Admin Panel
            </p>

            <h1 className="text-3xl font-extrabold text-[#30231e]">
              Listing Management
            </h1>

            <p className="mt-2 text-[#8b7b72]">
              Review, approve and manage marketplace listings.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="w-fit rounded-xl border border-[#ead6cc] bg-white px-5 py-3 font-semibold text-[#62534b] transition hover:bg-[#f3e7df]"
          >
            ← Dashboard
          </Link>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">

          <div className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-[#8b7b72]">
              Pending Listings
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-amber-600">
              {pendingCount}
            </h2>
          </div>

          <div className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-[#8b7b72]">
              Approved Listings
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-green-600">
              {approvedCount}
            </h2>
          </div>

          <div className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-[#8b7b72]">
              Rejected Listings
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-red-600">
              {rejectedCount}
            </h2>
          </div>

        </div>

        {/* Search and Filter */}
        <div className="mb-6 rounded-2xl border border-[#ead6cc] bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row">

            <input
              type="text"
              placeholder="Search listings by title or description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 rounded-xl border border-[#ead6cc] px-4 py-3 text-[#62534b] outline-none transition focus:border-[#9c4526] focus:ring-2 focus:ring-[#9c4526]"
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-xl border border-[#ead6cc] px-4 py-3 text-[#62534b] outline-none focus:border-[#9c4526]"
            >
              <option value="ALL">All Listings</option>
              <option value="PENDING">Pending</option>
              <option value="APPROVED">Approved</option>
              <option value="REJECTED">Rejected</option>
              <option value="SOLD">Sold</option>
            </select>

            <button
              onClick={fetchListings}
              className="rounded-xl bg-[#9c4526] px-6 py-3 font-semibold text-white transition hover:bg-[#602b1b]"
            >
              Refresh
            </button>

          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {/* Listings */}
        <div className="space-y-5">

          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-[#30231e]">
              All Listings
            </h2>

            <span className="text-sm text-[#8b7b72]">
              {listings.length} listings found
            </span>
          </div>

          {listings.length === 0 ? (
            <div className="rounded-2xl border border-[#ead6cc] bg-white py-16 text-center shadow-sm">
              <div className="mb-3 text-5xl">📦</div>
              <h3 className="text-xl font-bold text-[#30231e]">
                No listings found
              </h3>
              <p className="mt-2 text-[#8b7b72]">
                There are no listings matching your search.
              </p>
            </div>
          ) : (
            listings.map((listing) => (
              <div
                key={listing._id}
                className="overflow-hidden rounded-2xl border border-[#ead6cc] bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="flex flex-col md:flex-row">

                  {/* Product Image */}
                  <div className="h-56 w-full bg-[#f3e7df] md:h-auto md:w-64 md:shrink-0">
                    {listing.images?.[0] ? (
                      <img
                        src={listing.images[0]}
                        alt={listing.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full min-h-48 items-center justify-center text-6xl">
                        📦
                      </div>
                    )}
                  </div>

                  {/* Product Information */}
                  <div className="flex flex-1 flex-col justify-between p-5">

                    <div>
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${getStatusStyle(
                            listing.status
                          )}`}
                        >
                          {listing.status}
                        </span>

                        <span className="text-sm text-[#a18f85]">
                          {new Date(listing.createdAt).toLocaleDateString()}
                        </span>

                      </div>

                      <h3 className="text-xl font-bold text-[#30231e]">
                        {listing.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#8b7b72]">
                        {listing.description}
                      </p>

                      <p className="mt-3 text-2xl font-extrabold text-[#9c4526]">
                        ৳{listing.price.toLocaleString()}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2 text-xs">
                        <span className="rounded-lg bg-[#f3e7df] px-3 py-2 text-[#62534b]">
                          {listing.category?.name || "Uncategorized"}
                        </span>

                        <span className="rounded-lg bg-[#f3e7df] px-3 py-2 text-[#62534b]">
                          {listing.condition}
                        </span>

                        <span className="rounded-lg bg-[#f3e7df] px-3 py-2 text-[#62534b]">
                          📍 {listing.location}
                        </span>
                      </div>

                      <div className="mt-4 rounded-xl bg-[#faf7f4] p-3">
                        <p className="text-sm font-semibold text-[#30231e]">
                          Seller: {listing.seller?.name || "Unknown"}
                        </p>

                        <p className="mt-1 text-xs text-[#8b7b72]">
                          {listing.seller?.email || ""}
                        </p>
                      </div>

                      {listing.rejectionReason && (
                        <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                          <strong>Rejection Reason:</strong>{" "}
                          {listing.rejectionReason}
                        </p>
                      )}
                    </div>

                    {/* Admin Actions */}
                    {listing.status === "PENDING" && (
                      <div className="mt-5 flex flex-wrap gap-3">

                        <button
                          onClick={() => handleApprove(listing._id)}
                          disabled={processingId === listing._id}
                          className="rounded-xl bg-green-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-green-700 disabled:opacity-50"
                        >
                          {processingId === listing._id
                            ? "Processing..."
                            : "✓ Approve"}
                        </button>

                        <button
                          onClick={() => handleReject(listing._id)}
                          disabled={processingId === listing._id}
                          className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700 disabled:opacity-50"
                        >
                          ✕ Reject
                        </button>

                      </div>
                    )}

                  </div>
                </div>
              </div>
            ))
          )}

        </div>
      </div>
    </div>
  );
}

