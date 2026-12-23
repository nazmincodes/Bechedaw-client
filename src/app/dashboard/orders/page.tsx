"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Listing = {
  _id: string;
  title: string;
  images: string[];
  price: number;
};

type Order = {
  _id: string;
  listing: Listing | null;
  totalAmount: number;
  orderStatus: string;
  paymentStatus: string;
  createdAt: string;
};

export default function MyOrdersPage() {
  const router = useRouter();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [payingId, setPayingId] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/orders/my-orders`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const result = await response.json();

        if (response.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          router.push("/login");
          return;
        }

        if (!response.ok) {
          throw new Error(result.message || "Failed to load orders.");
        }

        setOrders(result.data || []);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [router]);

  // Start SSLCommerz Payment
  const handlePayment = async (orderId: string) => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    setPayingId(orderId);
    setError("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/payments/sslcommerz/initiate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            orderId,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Payment initialization failed."
        );
      }

      const gatewayUrl = result.data?.gatewayUrl;

      if (!gatewayUrl) {
        throw new Error("Payment Gateway URL not found.");
      }

      // Redirect to SSLCommerz
      window.location.assign(gatewayUrl);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Payment failed to start."
      );

      setPayingId("");
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "CONFIRMED":
      case "DELIVERED":
        return "bg-green-100 text-green-700";

      case "SHIPPED":
        return "bg-[#f3e7df] text-[#9c4526]";

      case "CANCELLED":
        return "bg-red-100 text-red-700";

      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf7f4]">
        <p className="font-semibold text-[#9c4526]">
          Loading your orders...
        </p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf7f4] px-5 py-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-[#30231e]">
              My Orders 📦
            </h1>

            <p className="mt-2 text-sm text-[#8b7b72]">
              Track and manage your purchases.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="rounded-full border border-[#ead6cc] bg-white px-5 py-2.5 text-sm font-semibold text-[#62534b] transition hover:bg-[#f3e7df]"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl bg-red-100 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Order Count */}
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-[#9c4526] to-[#482014] p-6 text-white shadow-lg">
          <p className="text-sm text-white/80">
            Total Orders
          </p>

          <h2 className="mt-2 text-4xl font-extrabold">
            {orders.length}
          </h2>
        </div>

        {/* Empty State */}
        {orders.length === 0 ? (
          <div className="rounded-3xl border border-[#ead6cc] bg-white px-6 py-16 text-center shadow-sm">
            <div className="mb-5 text-6xl">🛍️</div>

            <h2 className="mb-3 text-2xl font-bold text-[#30231e]">
              No Orders Yet!
            </h2>

            <p className="mb-7 text-[#8b7b72]">
              You haven&apos;t purchased anything yet. Explore our marketplace
              and find something you love.
            </p>

            <Link
              href="/"
              className="inline-block rounded-full bg-[#9c4526] px-7 py-3 font-semibold text-white transition hover:bg-[#602b1b]"
            >
              Explore Products
            </Link>
          </div>
        ) : (

          /* Orders List */
          <div className="space-y-5">
            {orders.map((order) => (
              <div
                key={order._id}
                className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                {/* Order Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ead6cc] pb-4">
                  <div>
                    <p className="text-xs text-[#a18f85]">
                      Order ID
                    </p>

                    <p className="mt-1 text-sm font-bold text-[#30231e]">
                      #{order._id.slice(-8).toUpperCase()}
                    </p>
                  </div>

                  <p className="text-sm text-[#8b7b72]">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>

                {/* Product Information */}
                <div className="flex flex-wrap items-center gap-5 py-5">
                  {order.listing?.images?.[0] ? (
                    <img
                      src={order.listing.images[0]}
                      alt={order.listing.title}
                      className="h-24 w-24 rounded-xl object-cover"
                    />
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-[#9c4526] text-3xl">
                      📦
                    </div>
                  )}

                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-[#30231e]">
                      {order.listing?.title || "Product unavailable"}
                    </h3>

                    <p className="mt-2 text-sm text-[#8b7b72]">
                      Order Amount
                    </p>

                    <p className="text-xl font-extrabold text-[#9c4526]">
                      ৳{order.totalAmount.toLocaleString("en-BD")}
                    </p>
                  </div>
                </div>

                {/* Status Information */}
                <div className="flex flex-wrap gap-3 border-t border-[#ead6cc] pt-4">
                  <div>
                    <p className="mb-2 text-xs text-[#a18f85]">
                      Order Status
                    </p>

                    <span
                      className={`rounded-full px-4 py-2 text-xs font-bold ${getStatusStyle(order.orderStatus)}`}
                    >
                      {order.orderStatus}
                    </span>
                  </div>

                  <div>
                    <p className="mb-2 text-xs text-[#a18f85]">
                      Payment Status
                    </p>

                    <span
                      className={`rounded-full px-4 py-2 text-xs font-bold ${
                        order.paymentStatus === "PAID"
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {order.paymentStatus}
                    </span>
                  </div>
                </div>

                {/* Pay Now Button */}
                {order.paymentStatus !== "PAID" &&
                  order.orderStatus !== "CANCELLED" && (
                    <div className="mt-5 border-t border-[#ead6cc] pt-5">
                      <button
                        onClick={() => handlePayment(order._id)}
                        disabled={payingId === order._id}
                        className="rounded-xl bg-gradient-to-r from-[#9c4526] to-[#78351e] px-7 py-3 font-bold text-white shadow-md transition hover:from-[#9c4526] hover:to-[#602b1b] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {payingId === order._id
                          ? "Connecting to Payment Gateway..."
                          : "💳 Pay Now"}
                      </button>
                    </div>
                  )}
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}


