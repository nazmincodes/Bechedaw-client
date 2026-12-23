"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Order = {
  _id: string;
  buyer?: { name?: string; email?: string };
  seller?: { name?: string; email?: string };
  listing?: { title?: string };
  totalAmount: number;
  deliveryAddress: string;
  phone: string;
  orderStatus: string;
  paymentStatus: string;
  createdAt: string;
};

const orderStatuses = [
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

export default function AdminOrdersPage() {
  const router = useRouter();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [orderFilter, setOrderFilter] = useState("ALL");
  const [paymentFilter, setPaymentFilter] = useState("ALL");
  const [updating, setUpdating] = useState("");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/login");
        return;
      }

      const params = new URLSearchParams();

      if (orderFilter !== "ALL") {
        params.set("orderStatus", orderFilter);
      }

      if (paymentFilter !== "ALL") {
        params.set("paymentStatus", paymentFilter);
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/orders/admin/all?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load orders");
      }

      setOrders(result.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [orderFilter, paymentFilter]);

  const updateStatus = async (id: string, orderStatus: string) => {
    try {
      setUpdating(id);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/orders/admin/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ orderStatus }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Status update failed");
      }

      await fetchOrders();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Status update failed"
      );
    } finally {
      setUpdating("");
    }
  };

  const paidOrders = orders.filter(
    (order) => order.paymentStatus === "PAID"
  ).length;

  const totalRevenue = orders
    .filter((order) => order.paymentStatus === "PAID")
    .reduce((total, order) => total + order.totalAmount, 0);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 text-gray-900 dark:bg-[#100D1C] dark:text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/dashboard"
              className="mb-3 inline-block text-sm text-violet-600 hover:underline dark:text-violet-400"
            >
              ← Back to Dashboard
            </Link>

            <h1 className="text-3xl font-bold">Order Management</h1>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              View and manage all marketplace orders.
            </p>
          </div>

          <button
            onClick={fetchOrders}
            className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            ↻ Refresh Orders
          </button>
        </div>

        <div className="mb-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-violet-100 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#1D1830]">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Total Orders
            </p>
            <h2 className="mt-2 text-3xl font-bold">{orders.length}</h2>
          </div>

          <div className="rounded-2xl border border-violet-100 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#1D1830]">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Paid Orders
            </p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {paidOrders}
            </h2>
          </div>

          <div className="rounded-2xl border border-violet-100 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#1D1830]">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Paid Amount
            </p>
            <h2 className="mt-2 text-3xl font-bold text-violet-600 dark:text-violet-400">
              ৳{totalRevenue.toLocaleString("en-BD")}
            </h2>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-4 rounded-2xl border border-violet-100 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#1D1830]">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Order Status
            </label>
            <select
              value={orderFilter}
              onChange={(e) => setOrderFilter(e.target.value)}
              className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 dark:border-white/10 dark:bg-[#29223F]"
            >
              <option value="ALL">All Orders</option>
              {orderStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Payment Status
            </label>
            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 dark:border-white/10 dark:bg-[#29223F]"
            >
              <option value="ALL">All Payments</option>
              <option value="UNPAID">UNPAID</option>
              <option value="PAID">PAID</option>
              <option value="REFUNDED">REFUNDED</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
            {error}
          </div>
        )}

        <div className="overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-sm dark:border-white/10 dark:bg-[#1D1830]">
          <div className="border-b border-gray-100 px-5 py-4 dark:border-white/10">
            <h2 className="font-semibold">All Marketplace Orders</h2>
          </div>

          {loading ? (
            <div className="p-12 text-center text-gray-500">
              Loading orders...
            </div>
          ) : orders.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              No orders found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1100px] text-left text-sm">
                <thead className="bg-violet-50 text-gray-600 dark:bg-[#29223F] dark:text-gray-300">
                  <tr>
                    <th className="px-5 py-4">Product</th>
                    <th className="px-5 py-4">Buyer</th>
                    <th className="px-5 py-4">Seller</th>
                    <th className="px-5 py-4">Amount</th>
                    <th className="px-5 py-4">Payment</th>
                    <th className="px-5 py-4">Order Status</th>
                    <th className="px-5 py-4">Update Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100 dark:divide-white/10">
                  {orders.map((order) => (
                    <tr key={order._id} className="hover:bg-violet-50/50 dark:hover:bg-white/5">
                      <td className="px-5 py-4 font-medium">
                        {order.listing?.title || "Product unavailable"}
                        <p className="mt-1 text-xs text-gray-400">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        {order.buyer?.name || "N/A"}
                        <p className="text-xs text-gray-400">
                          {order.buyer?.email || ""}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        {order.seller?.name || "N/A"}
                        <p className="text-xs text-gray-400">
                          {order.seller?.email || ""}
                        </p>
                      </td>

                      <td className="px-5 py-4 font-semibold">
                        ৳{order.totalAmount.toLocaleString("en-BD")}
                      </td>

                      <td className="px-5 py-4">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          order.paymentStatus === "PAID"
                            ? "bg-green-100 text-green-700"
                            : order.paymentStatus === "REFUNDED"
                            ? "bg-orange-100 text-orange-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}>
                          {order.paymentStatus}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        {order.orderStatus}
                      </td>

                      <td className="px-5 py-4">
                        <select
                          value={order.orderStatus}
                          disabled={updating === order._id}
                          onChange={(e) =>
                            updateStatus(order._id, e.target.value)
                          }
                          className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs outline-none focus:border-violet-500 disabled:opacity-50 dark:border-white/10 dark:bg-[#29223F]"
                        >
                          {orderStatuses.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>

                        {updating === order._id && (
                          <p className="mt-1 text-xs text-violet-500">
                            Updating...
                          </p>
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
    </main>
  );
}
