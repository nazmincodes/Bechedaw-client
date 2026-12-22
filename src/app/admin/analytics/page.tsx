"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Analytics = {
  users: {
    total: number;
    sellers: number;
    admins: number;
  };
  listings: {
    total: number;
    approved: number;
    pending: number;
    rejected: number;
    sold: number;
  };
  orders: {
    total: number;
    pending: number;
    delivered: number;
    cancelled: number;
  };
  revenue: {
    total: number;
    currency: string;
  };
};

export default function AdminAnalyticsPage() {
  const router = useRouter();

  const [data, setData] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:5000/api/analytics",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load analytics.");
        }

        setData(result.data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8f9ff]">
        <p className="font-bold text-violet-600">
          Loading Analytics...
        </p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#f8f9ff]">
        <p className="font-semibold text-red-500">
          {error || "Analytics not available."}
        </p>

        <Link
          href="/dashboard"
          className="rounded-xl bg-violet-600 px-6 py-3 font-bold text-white"
        >
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const cards = [
    {
      title: "Total Users",
      value: data.users.total,
      icon: "👥",
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Total Sellers",
      value: data.users.sellers,
      icon: "🏪",
      color: "bg-green-100 text-green-700",
    },
    {
      title: "Total Listings",
      value: data.listings.total,
      icon: "📦",
      color: "bg-violet-100 text-violet-700",
    },
    {
      title: "Total Orders",
      value: data.orders.total,
      icon: "🛒",
      color: "bg-orange-100 text-orange-700",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f8f9ff] px-5 py-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-bold text-violet-600">ADMIN PANEL</p>

            <h1 className="mt-2 text-3xl font-extrabold text-gray-900">
              Platform Analytics
            </h1>

            <p className="mt-2 text-gray-500">
              Monitor your marketplace performance.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="rounded-xl border border-gray-200 bg-white px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            ← Dashboard
          </Link>
        </div>

        {/* Main Statistics */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-500">
                    {card.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-extrabold text-gray-900">
                    {card.value.toLocaleString()}
                  </h2>
                </div>

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${card.color}`}
                >
                  {card.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Revenue */}
        <section className="mt-7 rounded-3xl bg-gradient-to-r from-violet-700 to-indigo-900 p-8 text-white shadow-lg">
          <p className="text-sm font-semibold text-violet-200">
            TOTAL PLATFORM REVENUE
          </p>

          <h2 className="mt-3 text-4xl font-extrabold">
            {data.revenue.currency}{" "}
            {data.revenue.total.toLocaleString()}
          </h2>

          <p className="mt-3 text-sm text-violet-200">
            Revenue calculated from successfully paid orders.
          </p>
        </section>

        {/* Listing Statistics */}
        <section className="mt-8 rounded-2xl border border-gray-100 bg-white p-7 shadow-sm">
          <h2 className="mb-6 text-xl font-extrabold text-gray-900">
            Listing Statistics
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { label: "Approved", value: data.listings.approved, color: "text-green-600" },
              { label: "Pending", value: data.listings.pending, color: "text-amber-600" },
              { label: "Rejected", value: data.listings.rejected, color: "text-red-600" },
              { label: "Sold", value: data.listings.sold, color: "text-blue-600" },
              { label: "Total", value: data.listings.total, color: "text-violet-600" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-gray-50 p-5">
                <p className="text-sm font-semibold text-gray-500">
                  {item.label}
                </p>

                <p className={`mt-2 text-2xl font-extrabold ${item.color}`}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Order Statistics */}
        <section className="mt-7 rounded-2xl border border-gray-100 bg-white p-7 shadow-sm">
          <h2 className="mb-6 text-xl font-extrabold text-gray-900">
            Order Statistics
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Total Orders", value: data.orders.total, color: "text-violet-600" },
              { label: "Pending", value: data.orders.pending, color: "text-amber-600" },
              { label: "Delivered", value: data.orders.delivered, color: "text-green-600" },
              { label: "Cancelled", value: data.orders.cancelled, color: "text-red-600" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-gray-50 p-5">
                <p className="text-sm font-semibold text-gray-500">
                  {item.label}
                </p>

                <p className={`mt-2 text-2xl font-extrabold ${item.color}`}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* User Statistics */}
        <section className="mt-7 rounded-2xl border border-gray-100 bg-white p-7 shadow-sm">
          <h2 className="mb-6 text-xl font-extrabold text-gray-900">
            User Statistics
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Total Users", value: data.users.total },
              { label: "Sellers", value: data.users.sellers },
              { label: "Admins", value: data.users.admins },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-gray-50 p-5">
                <p className="text-sm font-semibold text-gray-500">
                  {item.label}
                </p>

                <p className="mt-2 text-2xl font-extrabold text-gray-900">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Dashboard Button */}
        <div className="mt-8 text-center">
          <Link
            href="/dashboard"
            className="inline-flex rounded-xl bg-violet-600 px-7 py-3 font-bold text-white transition hover:bg-violet-700"
          >
            ← Back to Admin Dashboard
          </Link>
        </div>

      </div>
    </main>
  );
}