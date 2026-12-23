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
  advancedAnalytics: {
    monthlyRevenue: {
      _id: string;
      totalSales: number;
      totalRevenue: number;
    }[];
    orderStatusDistribution: {
      _id: string;
      total: number;
    }[];
    popularCategories: {
      categoryId: string;
      categoryName: string;
      totalListings: number;
    }[];
    sellerAnalytics: {
      _id: string;
      name: string;
      email: string;
      totalListings: number;
      totalOrders: number;
      totalRevenue: number;
    }[];
    sellerApplicationTrends: {
      _id: string;
      totalApplications: number;
      pending: number;
      approved: number;
      rejected: number;
    }[];
  };
};

const formatMonth = (month: string) => {
  const [year, monthNumber] = month.split("-");
  const date = new Date(Number(year), Number(monthNumber) - 1);

  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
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
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/analytics`,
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
      <div className="flex min-h-screen items-center justify-center bg-[#faf7f4]">
        <p className="font-bold text-[#9c4526]">
          Loading Analytics...
        </p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#faf7f4]">
        <p className="font-semibold text-red-500">
          {error || "Analytics not available."}
        </p>

        <Link
          href="/dashboard"
          className="rounded-xl bg-[#9c4526] px-6 py-3 font-bold text-white"
        >
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const advanced = data.advancedAnalytics;

  const cards = [
    {
      title: "Total Users",
      value: data.users.total,
      icon: "👥",
      color: "bg-[#f3e7df] text-[#9c4526]",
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
      color: "bg-[#f3e7df] text-[#9c4526]",
    },
    {
      title: "Total Orders",
      value: data.orders.total,
      icon: "🛒",
      color: "bg-orange-100 text-orange-700",
    },
  ];

  const maxRevenue = Math.max(
    ...advanced.monthlyRevenue.map((item) => item.totalRevenue),
    1
  );

  const maxApplications = Math.max(
    ...advanced.sellerApplicationTrends.map(
      (item) => item.totalApplications
    ),
    1
  );

  const maxCategoryListings = Math.max(
    ...advanced.popularCategories.map((item) => item.totalListings),
    1
  );

  const statusColors: Record<string, string> = {
    PENDING: "bg-amber-500",
    CONFIRMED: "bg-blue-500",
    SHIPPED: "bg-[#a95738]",
    DELIVERED: "bg-green-500",
    CANCELLED: "bg-red-500",
    REFUNDED: "bg-[#8b7b72]",
  };

  return (
    <main className="min-h-screen bg-[#faf7f4] px-5 py-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-bold text-[#9c4526]">ADMIN PANEL</p>

            <h1 className="mt-2 text-3xl font-extrabold text-[#30231e]">
              Platform Analytics
            </h1>

            <p className="mt-2 text-[#8b7b72]">
              Monitor your marketplace performance.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="rounded-xl border border-[#ead6cc] bg-white px-5 py-3 font-semibold text-[#62534b] transition hover:bg-[#faf7f4]"
          >
            ← Dashboard
          </Link>
        </div>

        {/* Main Statistics */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#8b7b72]">
                    {card.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-extrabold text-[#30231e]">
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
        <section className="mt-7 rounded-3xl bg-gradient-to-r from-[#9c4526] to-[#482014] p-8 text-white shadow-lg">
          <p className="text-sm font-semibold text-[#9c4526]">
            TOTAL PLATFORM REVENUE
          </p>

          <h2 className="mt-3 text-4xl font-extrabold">
            {data.revenue.currency}{" "}
            {data.revenue.total.toLocaleString()}
          </h2>

          <p className="mt-3 text-sm text-[#9c4526]">
            Revenue calculated from successfully paid orders.
          </p>
        </section>

        {/* Listing Statistics */}
        <section className="mt-8 rounded-2xl border border-[#ead6cc] bg-white p-7 shadow-sm">
          <h2 className="mb-6 text-xl font-extrabold text-[#30231e]">
            Listing Statistics
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { label: "Approved", value: data.listings.approved, color: "text-green-600" },
              { label: "Pending", value: data.listings.pending, color: "text-amber-600" },
              { label: "Rejected", value: data.listings.rejected, color: "text-red-600" },
              { label: "Sold", value: data.listings.sold, color: "text-[#9c4526]" },
              { label: "Total", value: data.listings.total, color: "text-[#9c4526]" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-[#faf7f4] p-5">
                <p className="text-sm font-semibold text-[#8b7b72]">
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
        <section className="mt-7 rounded-2xl border border-[#ead6cc] bg-white p-7 shadow-sm">
          <h2 className="mb-6 text-xl font-extrabold text-[#30231e]">
            Order Statistics
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Total Orders", value: data.orders.total, color: "text-[#9c4526]" },
              { label: "Pending", value: data.orders.pending, color: "text-amber-600" },
              { label: "Delivered", value: data.orders.delivered, color: "text-green-600" },
              { label: "Cancelled", value: data.orders.cancelled, color: "text-red-600" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-[#faf7f4] p-5">
                <p className="text-sm font-semibold text-[#8b7b72]">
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
        <section className="mt-7 rounded-2xl border border-[#ead6cc] bg-white p-7 shadow-sm">
          <h2 className="mb-6 text-xl font-extrabold text-[#30231e]">
            User Statistics
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Total Users", value: data.users.total },
              { label: "Sellers", value: data.users.sellers },
              { label: "Admins", value: data.users.admins },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-[#faf7f4] p-5">
                <p className="text-sm font-semibold text-[#8b7b72]">
                  {item.label}
                </p>

                <p className="mt-2 text-2xl font-extrabold text-[#30231e]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 1. Monthly Revenue and Sales Trends */}
        <section className="mt-7 rounded-2xl border border-[#ead6cc] bg-white p-7 shadow-sm">
          <div className="mb-6">
            <h2 className="text-xl font-extrabold text-[#30231e]">
              Monthly Revenue & Sales Trends
            </h2>
            <p className="mt-1 text-sm text-[#8b7b72]">
              Monthly successfully paid orders and revenue.
            </p>
          </div>

          {advanced.monthlyRevenue.length === 0 ? (
            <p className="py-8 text-center text-[#a18f85]">
              No paid sales data available yet.
            </p>
          ) : (
            <div className="space-y-6">
              {advanced.monthlyRevenue.map((item) => (
                <div key={item._id}>
                  <div className="mb-2 flex flex-wrap justify-between gap-2">
                    <span className="font-bold text-[#62534b]">
                      {formatMonth(item._id)}
                    </span>

                    <span className="text-sm font-semibold text-[#9c4526]">
                      BDT {item.totalRevenue.toLocaleString()} · {item.totalSales} sales
                    </span>
                  </div>

                  <div className="h-4 overflow-hidden rounded-full bg-[#f3e7df]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#9c4526] to-[#602b1b]"
                      style={{
                        width: `${Math.max(
                          (item.totalRevenue / maxRevenue) * 100,
                          2
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 2. Order Status Distribution */}
        <section className="mt-7 rounded-2xl border border-[#ead6cc] bg-white p-7 shadow-sm">
          <h2 className="mb-2 text-xl font-extrabold text-[#30231e]">
            Order Status Distribution
          </h2>

          <p className="mb-6 text-sm text-[#8b7b72]">
            Breakdown of orders by their current status.
          </p>

          {advanced.orderStatusDistribution.length === 0 ? (
            <p className="py-8 text-center text-[#a18f85]">
              No order data available.
            </p>
          ) : (
            <div className="space-y-5">
              {advanced.orderStatusDistribution.map((item) => {
                const percentage =
                  data.orders.total > 0
                    ? (item.total / data.orders.total) * 100
                    : 0;

                return (
                  <div key={item._id}>
                    <div className="mb-2 flex justify-between">
                      <span className="font-bold text-[#62534b]">
                        {item._id}
                      </span>

                      <span className="text-sm font-bold text-[#62534b]">
                        {item.total} ({percentage.toFixed(1)}%)
                      </span>
                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-[#f3e7df]">
                      <div
                        className={`h-full rounded-full ${
                          statusColors[item._id] || "bg-[#9c4526]"
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* 3. Popular Categories */}
        <section className="mt-7 rounded-2xl border border-[#ead6cc] bg-white p-7 shadow-sm">
          <h2 className="mb-2 text-xl font-extrabold text-[#30231e]">
            Popular Categories
          </h2>

          <p className="mb-6 text-sm text-[#8b7b72]">
            Categories ranked by approved product listings.
          </p>

          {advanced.popularCategories.length === 0 ? (
            <p className="py-8 text-center text-[#a18f85]">
              No category data available.
            </p>
          ) : (
            <div className="space-y-5">
              {advanced.popularCategories.map((item, index) => (
                <div key={item.categoryId}>
                  <div className="mb-2 flex justify-between gap-3">
                    <span className="font-semibold text-[#62534b]">
                      {index + 1}. {item.categoryName}
                    </span>

                    <span className="font-bold text-[#9c4526]">
                      {item.totalListings} listings
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-[#f3e7df]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#9c4526] to-[#a95738]"
                      style={{
                        width: `${
                          (item.totalListings / maxCategoryListings) * 100
                        }%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 4. Seller Performance */}
        <section className="mt-7 overflow-hidden rounded-2xl border border-[#ead6cc] bg-white shadow-sm">
          <div className="p-7">
            <h2 className="text-xl font-extrabold text-[#30231e]">
              Seller Performance
            </h2>

            <p className="mt-1 text-sm text-[#8b7b72]">
              Listings, orders and revenue generated by each seller.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-[#faf7f4] text-xs uppercase text-[#8b7b72]">
                <tr>
                  <th className="px-6 py-4">Seller</th>
                  <th className="px-6 py-4">Listings</th>
                  <th className="px-6 py-4">Orders</th>
                  <th className="px-6 py-4">Revenue</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {advanced.sellerAnalytics.map((seller) => (
                  <tr key={seller._id} className="hover:bg-[#faf7f4]">
                    <td className="px-6 py-4">
                      <p className="font-bold text-[#30231e]">
                        {seller.name}
                      </p>

                      <p className="text-sm text-[#8b7b72]">
                        {seller.email}
                      </p>
                    </td>

                    <td className="px-6 py-4 font-semibold text-[#62534b]">
                      {seller.totalListings}
                    </td>

                    <td className="px-6 py-4 font-semibold text-[#62534b]">
                      {seller.totalOrders}
                    </td>

                    <td className="px-6 py-4 font-bold text-green-600">
                      BDT {seller.totalRevenue.toLocaleString()}
                    </td>
                  </tr>
                ))}

                {advanced.sellerAnalytics.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-6 py-8 text-center text-[#a18f85]"
                    >
                      No seller data available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* 5. Seller Application Trends */}
        <section className="mt-7 rounded-2xl border border-[#ead6cc] bg-white p-7 shadow-sm">
          <h2 className="mb-2 text-xl font-extrabold text-[#30231e]">
            Seller Application Trends
          </h2>

          <p className="mb-6 text-sm text-[#8b7b72]">
            Monthly seller applications and their approval status.
          </p>

          {advanced.sellerApplicationTrends.length === 0 ? (
            <p className="py-8 text-center text-[#a18f85]">
              No seller application data available.
            </p>
          ) : (
            <div className="space-y-6">
              {advanced.sellerApplicationTrends.map((item) => (
                <div
                  key={item._id}
                  className="rounded-xl bg-[#faf7f4] p-5"
                >
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-extrabold text-[#30231e]">
                      {formatMonth(item._id)}
                    </h3>

                    <span className="text-sm font-bold text-[#9c4526]">
                      {item.totalApplications} Applications
                    </span>
                  </div>

                  <div className="flex h-4 overflow-hidden rounded-full bg-gray-200">
                    <div
                      className="bg-green-500"
                      style={{
                        width: `${
                          (item.approved / maxApplications) * 100
                        }%`,
                      }}
                    />

                    <div
                      className="bg-amber-500"
                      style={{
                        width: `${
                          (item.pending / maxApplications) * 100
                        }%`,
                      }}
                    />

                    <div
                      className="bg-red-500"
                      style={{
                        width: `${
                          (item.rejected / maxApplications) * 100
                        }%`,
                      }}
                    />
                  </div>

                  <div className="mt-4 flex flex-wrap gap-5 text-sm font-semibold">
                    <span className="text-green-600">
                      Approved: {item.approved}
                    </span>

                    <span className="text-amber-600">
                      Pending: {item.pending}
                    </span>

                    <span className="text-red-600">
                      Rejected: {item.rejected}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Bottom Dashboard Button */}
        <div className="mt-8 text-center">
          <Link
            href="/dashboard"
            className="inline-flex rounded-xl bg-[#9c4526] px-7 py-3 font-bold text-white transition hover:bg-[#602b1b]"
          >
            ← Back to Admin Dashboard
          </Link>
        </div>

      </div>
    </main>
  );
}


