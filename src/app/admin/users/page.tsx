"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type User = {
  _id: string;
  name: string;
  email: string;
  role: string;
  phone?: string;
  isBlocked: boolean;
  isSuspended: boolean;
  isVerified: boolean;
  createdAt: string;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [role, setRole] = useState("ALL");
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchUsers();
    }, 300);

    return () => clearTimeout(timer);
  }, [role, search]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please login as Admin.");
      }

      const params = new URLSearchParams();
      params.append("role", role);

      if (search.trim()) {
        params.append("search", search.trim());
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/users/admin/all?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load users.");
      }

      setUsers(result.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  // Block / Unblock User
  const handleBlockToggle = async (user: User) => {
    const action = user.isBlocked ? "unblock" : "block";

    if (!window.confirm(`Are you sure you want to ${action} ${user.name}?`)) {
      return;
    }

    try {
      setUpdatingId(user._id);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please login as Admin.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/users/admin/${user._id}/block`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to update user.");
      }

      setUsers((previousUsers) =>
        previousUsers.map((item) =>
          item._id === user._id
            ? { ...item, isBlocked: result.data.isBlocked }
            : item
        )
      );

      alert(result.message);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setUpdatingId("");
    }
  };

  // Suspend / Reactivate Seller
  const handleSuspensionToggle = async (user: User) => {
    const action = user.isSuspended ? "reactivate" : "suspend";

    if (!window.confirm(`Are you sure you want to ${action} ${user.name}?`)) {
      return;
    }

    try {
      setUpdatingId(user._id);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please login as Admin.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/users/admin/${user._id}/suspend`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to update seller.");
      }

      setUsers((previousUsers) =>
        previousUsers.map((item) =>
          item._id === user._id
            ? { ...item, isSuspended: result.data.isSuspended }
            : item
        )
      );

      alert(result.message);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setUpdatingId("");
    }
  };

  // Verify / Unverify Account
  const handleVerificationToggle = async (user: User) => {
    const action = user.isVerified ? "remove verification from" : "verify";

    if (!window.confirm(`Are you sure you want to ${action} ${user.name}?`)) {
      return;
    }

    try {
      setUpdatingId(user._id);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please login as Admin.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/users/admin/${user._id}/verify`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to update verification.");
      }

      setUsers((previousUsers) =>
        previousUsers.map((item) =>
          item._id === user._id
            ? { ...item, isVerified: result.data.isVerified }
            : item
        )
      );

      alert(result.message);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setUpdatingId("");
    }
  };

  const buyers = users.filter((user) => user.role === "USER").length;
  const sellers = users.filter((user) => user.role === "SELLER").length;
  const admins = users.filter((user) => user.role === "ADMIN").length;

  const getRoleStyle = (userRole: string) => {
    switch (userRole) {
      case "ADMIN":
        return "bg-[#f3e7df] text-[#9c4526]";
      case "SELLER":
        return "bg-blue-100 text-blue-700";
      case "USER":
        return "bg-green-100 text-green-700";
      default:
        return "bg-[#f3e7df] text-[#62534b]";
    }
  };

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
              User Management
            </h1>

            <p className="mt-2 text-[#8b7b72]">
              View and manage all registered marketplace users.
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
            <p className="text-sm font-medium text-[#8b7b72]">Total Buyers</p>
            <h2 className="mt-3 text-3xl font-extrabold text-green-600">
              {buyers}
            </h2>
          </div>

          <div className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-[#8b7b72]">Total Sellers</p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#9c4526]">
              {sellers}
            </h2>
          </div>

          <div className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-[#8b7b72]">Total Admins</p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#9c4526]">
              {admins}
            </h2>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 rounded-2xl border border-[#ead6cc] bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row">
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 rounded-xl border border-[#ead6cc] px-4 py-3 text-[#62534b] outline-none transition focus:border-[#9c4526] focus:ring-2 focus:ring-[#9c4526]"
            />

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="rounded-xl border border-[#ead6cc] px-4 py-3 text-[#62534b] outline-none focus:border-[#9c4526]"
            >
              <option value="ALL">All Users</option>
              <option value="USER">Buyers</option>
              <option value="SELLER">Sellers</option>
              <option value="ADMIN">Admins</option>
            </select>

            <button
              onClick={fetchUsers}
              className="rounded-xl bg-[#9c4526] px-6 py-3 font-semibold text-white transition hover:bg-[#602b1b]"
            >
              Refresh
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {/* Users Table */}
        <div className="overflow-hidden rounded-2xl border border-[#ead6cc] bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-[#ead6cc] p-5">
            <h2 className="text-xl font-bold text-[#30231e]">
              Registered Users
            </h2>

            <span className="text-sm text-[#8b7b72]">
              {users.length} users found
            </span>
          </div>

          {loading ? (
            <div className="py-16 text-center text-[#8b7b72]">
              Loading users...
            </div>
          ) : users.length === 0 ? (
            <div className="py-16 text-center">
              <div className="mb-3 text-5xl">👥</div>
              <h3 className="text-lg font-bold text-[#30231e]">
                No users found
              </h3>
              <p className="mt-2 text-sm text-[#8b7b72]">
                Try changing your search or filter.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-[#faf7f4] text-xs uppercase tracking-wider text-[#8b7b72]">
                  <tr>
                    <th className="px-6 py-4">User</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4">Phone</th>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">Account Status</th>
                    <th className="px-6 py-4">Seller Status</th>
                    <th className="px-6 py-4">Verification</th>
                    <th className="px-6 py-4">Joined</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {users.map((user) => (
                    <tr key={user._id} className="transition hover:bg-[#faf7f4]">
                      <td className="whitespace-nowrap px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9c4526] font-bold text-white">
                            {user.name?.charAt(0).toUpperCase() || "U"}
                          </div>

                          <span className="font-semibold text-[#30231e]">
                            {user.name}
                          </span>
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-6 py-5 text-sm text-[#62534b]">
                        {user.email}
                      </td>

                      <td className="whitespace-nowrap px-6 py-5 text-sm text-[#62534b]">
                        {user.phone || "Not provided"}
                      </td>

                      <td className="whitespace-nowrap px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-bold ${getRoleStyle(user.role)}`}
                        >
                          {user.role}
                        </span>
                      </td>

                      {/* Block Status */}
                      <td className="whitespace-nowrap px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                            user.isBlocked
                              ? "bg-red-100 text-red-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {user.isBlocked ? "Blocked" : "Active"}
                        </span>
                      </td>

                      {/* Seller Status */}
                      <td className="whitespace-nowrap px-6 py-5">
                        {user.role === "SELLER" ? (
                          <span
                            className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                              user.isSuspended
                                ? "bg-red-100 text-red-700"
                                : "bg-green-100 text-green-700"
                            }`}
                          >
                            {user.isSuspended ? "Suspended" : "Active"}
                          </span>
                        ) : (
                          <span className="text-[#a18f85]">N/A</span>
                        )}
                      </td>

                      {/* Verification Status */}
                      <td className="whitespace-nowrap px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                            user.isVerified
                              ? "bg-blue-100 text-blue-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {user.isVerified ? "Verified ✓" : "Unverified"}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-6 py-5 text-sm text-[#8b7b72]">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>

                      {/* Actions */}
                      <td className="min-w-[190px] space-y-2 px-6 py-5">
                        {user.role === "ADMIN" ? (
                          <span className="text-xs font-semibold text-[#a18f85]">
                            Protected
                          </span>
                        ) : (
                          <>
                            <button
                              onClick={() => handleBlockToggle(user)}
                              disabled={updatingId === user._id}
                              className={`block w-full rounded-lg px-4 py-2 text-sm font-bold text-white transition disabled:cursor-not-allowed disabled:opacity-50 ${
                                user.isBlocked
                                  ? "bg-green-600 hover:bg-green-700"
                                  : "bg-red-600 hover:bg-red-700"
                              }`}
                            >
                              {updatingId === user._id
                                ? "Updating..."
                                : user.isBlocked
                                ? "Unblock"
                                : "Block"}
                            </button>

                            {user.role === "SELLER" && (
                              <button
                                onClick={() => handleSuspensionToggle(user)}
                                disabled={updatingId === user._id}
                                className={`block w-full rounded-lg px-4 py-2 text-sm font-bold text-white transition disabled:opacity-50 ${
                                  user.isSuspended
                                    ? "bg-green-600 hover:bg-green-700"
                                    : "bg-orange-500 hover:bg-orange-600"
                                }`}
                              >
                                {updatingId === user._id
                                  ? "Updating..."
                                  : user.isSuspended
                                  ? "Reactivate Seller"
                                  : "Suspend Seller"}
                              </button>
                            )}

                            <button
                              onClick={() => handleVerificationToggle(user)}
                              disabled={updatingId === user._id}
                              className={`block w-full rounded-lg px-4 py-2 text-sm font-bold text-white transition disabled:opacity-50 ${
                                user.isVerified
                                  ? "bg-gray-600 hover:bg-gray-700"
                                  : "bg-[#9c4526] hover:bg-[#602b1b]"
                              }`}
                            >
                              {updatingId === user._id
                                ? "Updating..."
                                : user.isVerified
                                ? "Unverify"
                                : "Verify Account"}
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


