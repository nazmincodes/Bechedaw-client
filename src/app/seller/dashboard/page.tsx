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
      <div className="flex min-h-screen items-center justify-center bg-[#faf7f4]">
        <p className="text-lg font-semibold text-white">
          Loading Dashboard...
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
            <p className="mb-2 text-sm font-semibold text-white">
              SELLER PANEL
            </p>

            <h1 className="text-3xl font-extrabold text-[#30231e]">
              Seller Dashboard
            </h1>

            <p className="mt-2 text-[#8b7b72]">
              Manage your orders and track your sales.
            </p>
          </div>

          <Link
            href="/"
            className="rounded-xl border border-[#ead6cc] bg-white px-5 py-3 font-semibold text-[#62534b] transition hover:border-[#9c4526] hover:text-white"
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

          <div className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-[#8b7b72]">
              Total Orders
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#30231e]">
              {orders.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-[#8b7b72]">
              Pending Orders
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-amber-500">
              {pendingOrders}
            </h2>
          </div>

          <div className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-[#8b7b72]">
              Confirmed Orders
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#9c4526]">
              {confirmedOrders}
            </h2>
          </div>

          <div className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-[#8b7b72]">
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
            className="group rounded-2xl border border-[#ead6cc] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-[#9c4526] hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-white">
                  PRODUCT MANAGEMENT
                </p>

                <h2 className="mt-3 text-2xl font-extrabold text-[#30231e]">
                  My Listings
                </h2>

                <p className="mt-2 text-sm text-[#8b7b72]">
                  View, edit and manage all your products.
                </p>
              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#9c4526] text-3xl transition group-hover:bg-[#602b1b]">
                📦
              </div>
            </div>

            <p className="mt-6 font-bold text-white">
              Manage Listings →
            </p>
          </Link>

          {/* Add New Product */}
          <Link
            href="/seller/dashboard/listings/create"
            className="group rounded-2xl border border-[#ead6cc] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-green-300 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-green-600">
                  START SELLING
                </p>

                <h2 className="mt-3 text-2xl font-extrabold text-[#30231e]">
                  Add New Product
                </h2>

                <p className="mt-2 text-sm text-[#8b7b72]">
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
          {/* Profile Settings */}
          <Link
            href="/dashboard/seller/profile"
            className="group rounded-2xl border border-[#ead6cc] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-[#9c4526] hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-[#9c4526]">
                  ACCOUNT MANAGEMENT
                </p>

                <h2 className="mt-3 text-2xl font-extrabold text-[#30231e]">
                  Profile Settings
                </h2>

                <p className="mt-2 text-sm text-[#8b7b72]">
                  Update your business and personal information.
                </p>
              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f5e7df] text-3xl transition group-hover:bg-[#9c4526]">
                👤
              </div>
            </div>

            <p className="mt-6 font-bold text-[#9c4526]">
              Update Profile →
            </p>
          </Link>
        </div>
        {/* Orders */}
        <div className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm sm:p-8">

          <div className="mb-7">
            <h2 className="text-2xl font-bold text-[#30231e]">
              Customer Orders
            </h2>

            <p className="mt-2 text-sm text-[#8b7b72]">
              View and manage orders placed for your products.
            </p>
          </div>

          {orders.length === 0 ? (
            <div className="rounded-xl bg-[#faf7f4] py-16 text-center">
              <p className="text-lg font-bold text-[#62534b]">
                No Orders Yet
              </p>
              <p className="mt-2 text-sm text-[#8b7b72]">
                Customer orders will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-5">

              {orders.map((order) => (
                <div
                  key={order._id}
                  className="rounded-2xl border border-[#ead6cc] p-5 transition hover:border-[#9c4526]"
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
                        <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-[#9c4526] text-3xl">
                          📦
                        </div>
                      )}

                      <div>
                        <h3 className="font-bold text-[#30231e]">
                          {order.listing?.title || "Product"}
                        </h3>

                        <p className="mt-1 text-sm text-[#8b7b72]">
                          Order ID: {order._id.slice(-8)}
                        </p>

                        <p className="mt-1 font-bold text-white">
                          ৳{order.totalAmount?.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {/* Status */}
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase text-[#a18f85]">
                        Order Status
                      </p>

                      <span className="rounded-full bg-[#9c4526] px-4 py-2 text-sm font-bold text-white">
                        {order.orderStatus}
                      </span>
                    </div>

                    {/* Action */}
                    <div>
                      <p className="mb-2 text-xs font-semibold text-[#a18f85]">
                        Update Status
                      </p>

                      <select
                        value={order.orderStatus}
                        onChange={(e) =>
                          updateOrderStatus(order._id, e.target.value)
                        }
                        className="w-full rounded-xl border border-[#ead6cc] bg-white px-4 py-3 text-sm font-medium text-[#62534b] outline-none focus:border-[#9c4526]"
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
                  <div className="mt-5 grid gap-3 border-t border-[#ead6cc] pt-5 text-sm sm:grid-cols-2">

                    <div>
                      <p className="font-semibold text-[#62534b]">
                        Customer
                      </p>
                      <p className="mt-1 text-[#8b7b72]">
                        {order.buyer?.name || "N/A"}
                      </p>
                      <p className="text-[#8b7b72]">
                        {order.buyer?.email || ""}
                      </p>
                    </div>

                    <div>
                      <p className="font-semibold text-[#62534b]">
                        Delivery Information
                      </p>
                      <p className="mt-1 text-[#8b7b72]">
                        {order.deliveryAddress || "N/A"}
                      </p>
                      <p className="text-[#8b7b72]">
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


