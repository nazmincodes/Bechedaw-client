"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Order = {
  _id: string;
  totalAmount: number;
  orderStatus: string;
  paymentStatus: string;
  deliveryAddress: string;
  phone: string;
  createdAt: string;
  listing?: {
    title: string;
    images: string[];
    price: number;
  };
  buyer?: {
    name: string;
    email: string;
  };
};

export default function SellerDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please login to access your dashboard.");
        setLoading(false);
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/orders/seller`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load orders.");
      }

      setOrders(result.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateOrderStatus = async (
    orderId: string,
    status: string
  ) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/orders/${orderId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            orderStatus: status,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Status update failed.");
      }

      await fetchOrders();
      alert("Order status updated successfully!");
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  };

  const pendingOrders = orders.filter(
    (order) => order.orderStatus === "PENDING"
  ).length;

  const confirmedOrders = orders.filter(
    (order) => order.orderStatus === "CONFIRMED"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.orderStatus === "DELIVERED"
  ).length;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-lg font-semibold text-violet-600">
          Loading Dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold text-violet-600">
              SELLER PANEL
            </p>

            <h1 className="text-3xl font-extrabold text-gray-900">
              Seller Dashboard
            </h1>

            <p className="mt-2 text-gray-500">
              Manage your orders and track your sales.
            </p>
          </div>

          <Link
            href="/"
            className="rounded-xl border border-gray-200 bg-white px-5 py-3 font-semibold text-gray-700 transition hover:border-violet-500 hover:text-violet-600"
          >
            Back to Home
          </Link>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}

        {/* Statistics */}
        <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Total Orders
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-gray-900">
              {orders.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Pending Orders
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-amber-500">
              {pendingOrders}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Confirmed Orders
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-blue-600">
              {confirmedOrders}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Delivered Orders
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-green-600">
              {deliveredOrders}
            </h2>
          </div>

        </div>
        {/* Seller Quick Actions */}
        <div className="mb-10 grid gap-5 md:grid-cols-2">

          {/* My Listings */}
          <Link
            href="/seller/dashboard/listings"
            className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-violet-600">
                  PRODUCT MANAGEMENT
                </p>

                <h2 className="mt-3 text-2xl font-extrabold text-gray-900">
                  My Listings
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  View, edit and manage all your products.
                </p>
              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-3xl transition group-hover:bg-violet-600">
                📦
              </div>
            </div>

            <p className="mt-6 font-bold text-violet-600">
              Manage Listings →
            </p>
          </Link>

          {/* Add New Product */}
          <Link
            href="/seller/dashboard/listings/create"
            className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-green-300 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-green-600">
                  START SELLING
                </p>

                <h2 className="mt-3 text-2xl font-extrabold text-gray-900">
                  Add New Product
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Create a new product listing for buyers.
                </p>
              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-3xl transition group-hover:bg-green-600">
                ➕
              </div>
            </div>

            <p className="mt-6 font-bold text-green-600">
              Create Listing →
            </p>
          </Link>

        </div>
        {/* Orders */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">

          <div className="mb-7">
            <h2 className="text-2xl font-bold text-gray-900">
              Customer Orders
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              View and manage orders placed for your products.
            </p>
          </div>

          {orders.length === 0 ? (
            <div className="rounded-xl bg-gray-50 py-16 text-center">
              <p className="text-lg font-bold text-gray-700">
                No Orders Yet
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Customer orders will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-5">

              {orders.map((order) => (
                <div
                  key={order._id}
                  className="rounded-2xl border border-gray-100 p-5 transition hover:border-violet-200"
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                    {/* Product */}
                    <div className="flex items-center gap-4">
                      {order.listing?.images?.[0] ? (
                        <img
                          src={order.listing.images[0]}
                          alt={order.listing.title}
                          className="h-20 w-20 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-violet-50 text-3xl">
                          📦
                        </div>
                      )}

                      <div>
                        <h3 className="font-bold text-gray-900">
                          {order.listing?.title || "Product"}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          Order ID: {order._id.slice(-8)}
                        </p>

                        <p className="mt-1 font-bold text-violet-600">
                          ৳{order.totalAmount?.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {/* Status */}
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase text-gray-400">
                        Order Status
                      </p>

                      <span className="rounded-full bg-violet-50 px-4 py-2 text-sm font-bold text-violet-700">
                        {order.orderStatus}
                      </span>
                    </div>

                    {/* Action */}
                    <div>
                      <p className="mb-2 text-xs font-semibold text-gray-400">
                        Update Status
                      </p>

                      <select
                        value={order.orderStatus}
                        onChange={(e) =>
                          updateOrderStatus(order._id, e.target.value)
                        }
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 outline-none focus:border-violet-500"
                      >
                        <option value="PENDING">Pending</option>
                        <option value="CONFIRMED">Confirmed</option>
                        <option value="SHIPPED">Shipped</option>
                        <option value="DELIVERED">Delivered</option>
                        <option value="CANCELLED">Cancelled</option>
                      </select>
                    </div>

                  </div>

                  {/* Customer Information */}
                  <div className="mt-5 grid gap-3 border-t border-gray-100 pt-5 text-sm sm:grid-cols-2">

                    <div>
                      <p className="font-semibold text-gray-700">
                        Customer
                      </p>
                      <p className="mt-1 text-gray-500">
                        {order.buyer?.name || "N/A"}
                      </p>
                      <p className="text-gray-500">
                        {order.buyer?.email || ""}
                      </p>
                    </div>

                    <div>
                      <p className="font-semibold text-gray-700">
                        Delivery Information
                      </p>
                      <p className="mt-1 text-gray-500">
                        {order.deliveryAddress || "N/A"}
                      </p>
                      <p className="text-gray-500">
                        {order.phone || "N/A"}
                      </p>
                    </div>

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