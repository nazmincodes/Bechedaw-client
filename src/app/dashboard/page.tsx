
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

type Application = {
  _id: string;
  businessName: string;
  phone: string;
  address: string;
  description: string;
  status: string;
  user?: {
    name?: string;
    email?: string;
  };
  applicant?: {
    name?: string;
    email?: string;
  };
};

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [appLoading, setAppLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchApplications = async (authToken: string) => {
    try {
      setAppLoading(true);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/seller-applications`,
        {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to load applications."
        );
      }

      setApplications(result.data || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load applications."
      );
    } finally {
      setAppLoading(false);
    }
  };

  useEffect(() => {
    const fetchUserProfile = async () => {
      const authToken = localStorage.getItem("token");

      if (!authToken) {
        router.push("/login");
        return;
      }

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/users/me`,
          {
            headers: {
              Authorization: `Bearer ${authToken}`,
            },
          }
        );

        const result = await response.json();

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          router.push("/login");
          return;
        }

        if (!response.ok) {
          throw new Error(
            result.message || "Failed to load profile."
          );
        }

        const profile = result.data;

        const userData = {
          id: profile._id,
          name: profile.name,
          email: profile.email,
          role: profile.role,
        };

        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));

        if (profile.role === "ADMIN") {
          await fetchApplications(authToken);
        }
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

    fetchUserProfile();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/");
  };

  const handleRoleDashboard = () => {
    if (user?.role === "SELLER") {
      router.push("/seller/dashboard");
    }
  };

  const handleApplicationAction = async (
    applicationId: string,
    action: "approve" | "reject"
  ) => {
    const confirmed = window.confirm(
      action === "approve"
        ? "Are you sure you want to approve this seller?"
        : "Are you sure you want to reject this application?"
    );

    if (!confirmed) return;

    try {
      const authToken = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/seller-applications/${applicationId}/${action}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Action failed.");
      }

      alert(
        action === "approve"
          ? "Seller approved successfully!"
          : "Application rejected successfully!"
      );

      if (authToken) {
        await fetchApplications(authToken);
      }
    } catch (err) {
      alert(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf7f4]">
        <p className="font-semibold text-[#9c4526]">
          Loading Dashboard...
        </p>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#faf7f4]">
        <p className="font-semibold text-red-500">
          {error || "Unable to load profile."}
        </p>

        <button
          onClick={() => router.push("/login")}
          className="rounded-full bg-[#9c4526] px-5 py-2 text-white"
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf7f4] px-5 py-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="text-2xl font-extrabold text-[#30231e]"
          >
            Beche<span className="text-[#9c4526]">daw.</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-full border border-[#ead6cc] bg-white px-5 py-2.5 text-sm font-semibold text-[#62534b]"
            >
              Back to Home
            </Link>

            <button
              onClick={handleLogout}
              className="rounded-full bg-red-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Welcome */}
        <section className="mb-10 rounded-3xl bg-gradient-to-r from-[#9c4526] to-[#482014] p-8 text-white shadow-xl md:p-12">
          <p className="mb-3 text-sm font-medium text-white/80">
            {user.role} DASHBOARD
          </p>

          <h1 className="mb-3 text-3xl font-extrabold md:text-4xl">
            Welcome back, {user.name}! 👋
          </h1>

          <p className="text-sm text-white/80 md:text-base">
            Manage your marketplace activities from here.
          </p>
        </section>

        {/* Profile */}
        <section className="mb-10 rounded-2xl border border-[#ead6cc] bg-white p-7 shadow-sm">
          <h2 className="mb-6 text-xl font-bold text-[#30231e]">
            Profile Information
          </h2>

          <div className="flex flex-wrap items-center gap-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#9c4526] text-2xl font-bold text-white">
              {user.name.charAt(0).toUpperCase()}
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#30231e]">
                {user.name}
              </h3>

              <p className="text-sm text-[#8b7b72]">
                {user.email}
              </p>

              <span className="mt-2 inline-block rounded-full bg-[#9c4526] px-3 py-1 text-xs font-bold text-white">
                {user.role}
              </span>
            </div>
          </div>
        </section>

        {/* ADMIN DASHBOARD */}
        {user.role === "ADMIN" && (
          <section>

            <h2 className="mb-6 text-2xl font-extrabold text-[#30231e]">
              Admin Management
            </h2>

            {/* ADMIN MANAGEMENT CARDS */}
            <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">

              {/* User Management */}
              <Link
                href="/admin/users"
                className="group rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3e7df] text-3xl transition group-hover:bg-[#602b1b]">
                  👥
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-[#30231e]">
                  User Management
                </h3>

                <p className="mt-2 text-sm text-[#8b7b72]">
                  Manage buyers, sellers, account status and verification.
                </p>

                <p className="mt-5 font-bold text-[#9c4526]">
                  Manage Users →
                </p>
              </Link>

              {/* Listing Management */}
              <Link
                href="/admin/listings"
                className="group rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#9c4526] text-3xl transition group-hover:bg-[#9c4526]">
                  📦
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-[#30231e]">
                  Listing Management
                </h3>

                <p className="mt-2 text-sm text-[#8b7b72]">
                  Review, approve and manage all product listings.
                </p>

                <p className="mt-5 font-bold text-[#9c4526]">
                  Manage Listings →
                </p>
              </Link>

              {/* Seller Applications */}
              <a
                href="#seller-applications"
                className="group rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-3xl transition group-hover:bg-green-600">
                  🏪
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-[#30231e]">
                  Seller Applications
                </h3>

                <p className="mt-2 text-sm text-[#8b7b72]">
                  Review and approve new seller registration requests.
                </p>

                <p className="mt-5 font-bold text-green-600">
                  View Applications →
                </p>
              </a>

              {/* Analytics */}
              <Link
                href="/admin/analytics"
                className="group rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-3xl transition group-hover:bg-orange-600">
                  📊
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-[#30231e]">
                  Platform Analytics
                </h3>

                <p className="mt-2 text-sm text-[#8b7b72]">
                  Monitor users, listings, orders and marketplace revenue.
                </p>

                <p className="mt-5 font-bold text-orange-600">
                  View Analytics →
                </p>
              </Link>

              {/* Category Management */}
              <Link
                href="/admin/categories"
                className="group rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-gray-900"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-100 text-2xl dark:bg-cyan-900/40">
                  🗂️
                </div>
                <h3 className="mb-2 text-lg font-bold text-[#30231e] dark:text-white">
                  Category Management
                </h3>
                <p className="mb-4 text-sm text-[#8b7b72] dark:text-gray-400">
                  Manage marketplace product categories.
                </p>
                <span className="font-semibold text-cyan-600 dark:text-cyan-400">
                  Manage Categories →
                </span>
              </Link>
              {/* Seller Applications */}
              <Link
                href="/admin/seller-applications"
                className="group rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-gray-900"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-2xl dark:bg-orange-900/40">
                  📋
                </div>
                <h3 className="mb-2 text-lg font-bold text-[#30231e] dark:text-white">
                  Seller Applications
                </h3>
                <p className="mb-4 text-sm text-[#8b7b72] dark:text-gray-400">
                  Review and approve seller registration requests.
                </p>
                <span className="font-semibold text-orange-600 dark:text-orange-400">
                  Manage Applications →
                </span>
              </Link>
              {/* Review Management */}
              <Link
                href="/admin/reviews"
                className="group rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-100 text-3xl transition group-hover:bg-yellow-500">
                  ⭐
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-[#30231e]">
                  Review Management
                </h3>

                <p className="mt-2 text-sm text-[#8b7b72]">
                  View and manage customer product reviews.
                </p>

                <p className="mt-5 font-bold text-yellow-600">
                  Manage Reviews →
                </p>
              </Link>

              {/* Order Management */}
              <Link
                href="/admin/orders"
                className="group rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-3xl transition group-hover:bg-green-600">
                  📋
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-[#30231e]">
                  Order Management
                </h3>

                <p className="mt-2 text-sm text-[#8b7b72]">
                  View and manage all marketplace orders and their statuses.
                </p>

                <p className="mt-5 font-bold text-green-600">
                  Manage Orders →
                </p>
              </Link>

              {/* Transaction Management */}
              <Link
                href="/admin/transactions"
                className="group rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ead6cc] text-3xl transition group-hover:bg-[#9c4526]">
                  💳
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-[#30231e]">
                  Transaction Management
                </h3>

                <p className="mt-2 text-sm text-[#8b7b72]">
                  View and monitor all marketplace payment transactions.
                </p>

                <p className="mt-5 font-bold text-[#9c4526]">
                  Manage Transactions →
                </p>
              </Link>
            </div>

            {/* SELLER APPLICATIONS SECTION */}
            <div
              id="seller-applications"
              className="mb-6 flex flex-wrap items-center justify-between gap-3"
            >
              <div>
                <h2 className="text-2xl font-extrabold text-[#30231e]">
                  Seller Applications
                </h2>

                <p className="mt-2 text-sm text-[#8b7b72]">
                  Review and manage seller registration requests.
                </p>
              </div>

              <button
                onClick={() =>
                  fetchApplications(
                    localStorage.getItem("token") || ""
                  )
                }
                className="rounded-xl bg-[#9c4526] px-5 py-3 text-sm font-bold text-white hover:bg-[#602b1b]"
              >
                Refresh
              </button>
            </div>

            {appLoading ? (
              <p className="py-10 text-center text-[#9c4526]">
                Loading applications...
              </p>
            ) : applications.length === 0 ? (
              <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
                <p className="text-lg font-bold text-[#30231e]">
                  No Seller Applications
                </p>

                <p className="mt-2 text-sm text-[#8b7b72]">
                  New seller applications will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {applications.map((application) => (
                  <div
                    key={application._id}
                    className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-[#30231e]">
                          {application.businessName}
                        </h3>

                        <p className="mt-2 text-sm text-[#8b7b72]">
                          {application.user?.name ||
                            application.applicant?.name ||
                            "Applicant"}
                        </p>

                        <p className="text-sm text-[#8b7b72]">
                          {application.user?.email ||
                            application.applicant?.email ||
                            ""}
                        </p>
                      </div>

                      <span className="rounded-full bg-amber-50 px-4 py-2 text-xs font-bold text-amber-700">
                        {application.status || "PENDING"}
                      </span>
                    </div>

                    <div className="mt-5 grid gap-4 border-t border-[#ead6cc] pt-5 sm:grid-cols-2">

                      <div>
                        <p className="text-xs font-bold uppercase text-[#a18f85]">
                          Phone
                        </p>

                        <p className="mt-1 text-sm text-[#62534b]">
                          {application.phone}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-bold uppercase text-[#a18f85]">
                          Address
                        </p>

                        <p className="mt-1 text-sm text-[#62534b]">
                          {application.address}
                        </p>
                      </div>

                      <div className="sm:col-span-2">
                        <p className="text-xs font-bold uppercase text-[#a18f85]">
                          Business Description
                        </p>

                        <p className="mt-1 text-sm leading-6 text-[#62534b]">
                          {application.description}
                        </p>
                      </div>

                    </div>

                    {application.status === "PENDING" ||
                      !application.status ? (
                      <div className="mt-6 flex flex-wrap gap-3">

                        <button
                          onClick={() =>
                            handleApplicationAction(
                              application._id,
                              "approve"
                            )
                          }
                          className="rounded-xl bg-green-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-700"
                        >
                          ✓ Approve Seller
                        </button>

                        <button
                          onClick={() =>
                            handleApplicationAction(
                              application._id,
                              "reject"
                            )
                          }
                          className="rounded-xl bg-red-50 px-6 py-3 text-sm font-bold text-red-600 transition hover:bg-red-100"
                        >
                          ✕ Reject
                        </button>

                      </div>
                    ) : null}

                  </div>
                ))}
              </div>
            )}

          </section>
        )}

        {/* SELLER DASHBOARD LINK */}
        {user.role === "SELLER" && (
          <section className="rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-[#30231e]">
              Seller Management
            </h2>

            <p className="mt-3 text-[#8b7b72]">
              Manage your products and customer orders.
            </p>

            <button
              onClick={handleRoleDashboard}
              className="mt-6 rounded-xl bg-[#9c4526] px-7 py-3 font-bold text-white hover:bg-[#602b1b]"
            >
              Open Seller Dashboard →
            </button>
          </section>
        )}

        {/* BUYER DASHBOARD */}
        {user.role === "USER" && (
          <section>
            <h2 className="mb-6 text-2xl font-extrabold text-[#30231e]">
              My Activities
            </h2>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              {[
                {
                  title: "Profile Settings",
                  description: "Update your personal information.",
                  icon: "👤",
                  link: "/dashboard/user/profile",
                },
                {
                  title: "My Orders",
                  description: "Track and manage your purchases.",
                  icon: "📦",
                  link: "/dashboard/orders",
                },
                {
                  title: "My Reviews",
                  description: "View your product reviews.",
                  icon: "⭐",
                  link: "/dashboard/reviews",
                },
                {
                  title: "Saved Products",
                  description: "Explore your favorite products.",
                  icon: "❤️",
                  link: "/dashboard/saved",
                },
              ].map((item) => (
                <Link
                  href={item.link}
                  key={item.title}
                  className="group rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#9c4526] text-2xl">
                    {item.icon}
                  </div>

                  <h3 className="mb-2 text-lg font-bold text-[#30231e]">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-6 text-[#8b7b72]">
                    {item.description}
                  </p>

                  <p className="mt-5 text-sm font-bold text-[#9c4526]">
                    Explore →
                  </p>
                </Link>
              ))}

            </div>
          </section>
        )}

      </div>
    </main>
  );
}







