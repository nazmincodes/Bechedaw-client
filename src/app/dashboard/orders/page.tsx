"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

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

type Review = {
  _id: string;
  order: string;
};

export default function MyOrdersPage() {
  const router = useRouter();

  const [orders, setOrders] = useState<Order[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [payingId, setPayingId] = useState("");

  const [activeReviewId, setActiveReviewId] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Load orders and existing reviews
  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [ordersResponse, reviewsResponse] =
          await Promise.all([
            fetch(`${API_URL}/api/orders/my-orders`, {
              headers,
            }),
            fetch(`${API_URL}/api/reviews/my-reviews`, {
              headers,
            }),
          ]);

        if (
          ordersResponse.status === 401 ||
          reviewsResponse.status === 401
        ) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          router.push("/login");
          return;
        }

        const ordersResult = await ordersResponse.json();
        const reviewsResult = await reviewsResponse.json();

        if (!ordersResponse.ok) {
          throw new Error(
            ordersResult.message || "Failed to load orders."
          );
        }

        if (!reviewsResponse.ok) {
          throw new Error(
            reviewsResult.message || "Failed to load reviews."
          );
        }

        setOrders(ordersResult.data || []);
        setReviews(reviewsResult.data || []);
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

    fetchData();
  }, [router]);

  // Check whether an order is already reviewed
  const isReviewed = (orderId: string) => {
    return reviews.some(
      (review) => review.order === orderId
    );
  };

  // Start SSLCommerz payment
  const handlePayment = async (orderId: string) => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    setPayingId(orderId);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        `${API_URL}/api/payments/sslcommerz/initiate`,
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

  // Open review form
  const openReview = (orderId: string) => {
    setActiveReviewId(orderId);
    setRating(5);
    setComment("");
    setError("");
    setSuccess("");
  };

  // Close review form
  const closeReview = () => {
    setActiveReviewId("");
    setRating(5);
    setComment("");
  };

  // Submit review
  const handleReviewSubmit = async (orderId: string) => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    if (rating < 1 || rating > 5) {
      setError("Please select a rating.");
      return;
    }

    if (!comment.trim()) {
      setError("Please write a review comment.");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        `${API_URL}/api/reviews`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            orderId,
            rating,
            comment: comment.trim(),
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to submit review."
        );
      }

      setReviews((previous) => [
        ...previous,
        {
          _id: result.data._id,
          order: orderId,
        },
      ]);

      closeReview();

      setSuccess("Review submitted successfully! ⭐");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to submit review."
      );
    } finally {
      setSubmitting(false);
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

        {/* Error message */}
        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl bg-red-100 p-4 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {/* Success message */}
        {success && (
          <div
            role="status"
            className="mb-6 rounded-xl bg-green-100 p-4 text-sm font-semibold text-green-700"
          >
            {success}
          </div>
        )}

        {/* Order count */}
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-[#9c4526] to-[#482014] p-6 text-white shadow-lg">
          <p className="text-sm text-white/80">
            Total Orders
          </p>

          <h2 className="mt-2 text-4xl font-extrabold">
            {orders.length}
          </h2>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-3xl border border-[#ead6cc] bg-white px-6 py-16 text-center shadow-sm">
            <div className="mb-5 text-6xl">🛍️</div>

            <h2 className="mb-3 text-2xl font-bold text-[#30231e]">
              No Orders Yet!
            </h2>

            <p className="mb-7 text-[#8b7b72]">
              You haven&apos;t purchased anything yet.
              Explore our marketplace and find something you love.
            </p>

            <Link
              href="/"
              className="inline-block rounded-full bg-[#9c4526] px-7 py-3 font-semibold text-white transition hover:bg-[#602b1b]"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order) => (
              <div
                key={order._id}
                className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                {/* Order header */}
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

                {/* Product information */}
                <div className="flex flex-wrap items-center gap-5 py-5">
                  {order.listing?.images?.[0] ? (
                    <img
                      src={order.listing.images[0]}
                      alt={order.listing.title}
                      className="h-24 w-24 rounded-xl object-cover"
                    />
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-[#f3e7df] text-3xl">
                      📦
                    </div>
                  )}

                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-[#30231e]">
                      {order.listing?.title ||
                        "Product unavailable"}
                    </h3>

                    <p className="mt-2 text-sm text-[#8b7b72]">
                      Order Amount
                    </p>

                    <p className="text-xl font-extrabold text-[#9c4526]">
                      ৳{order.totalAmount.toLocaleString("en-BD")}
                    </p>
                  </div>
                </div>

                {/* Order and payment status */}
                <div className="flex flex-wrap gap-5 border-t border-[#ead6cc] pt-4">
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

                {/* Payment button */}
                {order.paymentStatus !== "PAID" &&
                  order.orderStatus !== "CANCELLED" && (
                    <div className="mt-5 border-t border-[#ead6cc] pt-5">
                      <button
                        onClick={() =>
                          handlePayment(order._id)
                        }
                        disabled={payingId === order._id}
                        className="rounded-xl bg-gradient-to-r from-[#9c4526] to-[#78351e] px-7 py-3 font-bold text-white shadow-md transition hover:from-[#9c4526] hover:to-[#602b1b] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {payingId === order._id
                          ? "Connecting to Payment Gateway..."
                          : "💳 Pay Now"}
                      </button>
                    </div>
                  )}

                {/* Review section */}
                {order.orderStatus === "DELIVERED" && (
                  <div className="mt-5 border-t border-[#ead6cc] pt-5">
                    {isReviewed(order._id) ? (
                      <div className="flex flex-wrap items-center gap-4">
                        <span className="rounded-xl bg-green-100 px-5 py-3 text-sm font-bold text-green-700">
                          ✓ Reviewed
                        </span>

                        <Link
                          href="/dashboard/reviews"
                          className="text-sm font-semibold text-[#9c4526] hover:underline"
                        >
                          View My Reviews →
                        </Link>
                      </div>
                    ) : (
                      <button
                        onClick={() =>
                          activeReviewId === order._id
                            ? closeReview()
                            : openReview(order._id)
                        }
                        className="rounded-xl bg-gradient-to-r from-[#9c4526] to-[#78351e] px-6 py-3 font-bold text-white shadow-md transition hover:from-[#9c4526] hover:to-[#602b1b]"
                      >
                        ⭐ Write Review
                      </button>
                    )}

                    {/* Review form */}
                    {activeReviewId === order._id &&
                      !isReviewed(order._id) && (
                        <div className="mt-5 rounded-2xl border border-[#ead6cc] bg-[#faf7f4] p-5 sm:p-7">
                          <h3 className="text-xl font-extrabold text-[#30231e]">
                            How was your product?
                          </h3>

                          <p className="mt-2 text-sm text-[#8b7b72]">
                            Share your experience with other buyers.
                          </p>

                          {/* Star rating */}
                          <div className="mt-6">
                            <p className="mb-2 text-sm font-bold text-[#30231e]">
                              Your Rating
                            </p>

                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  key={star}
                                  type="button"
                                  aria-label={`${star} star`}
                                  aria-pressed={rating === star}
                                  onClick={() => setRating(star)}
                                  className={`text-4xl transition hover:scale-110 ${
                                    star <= rating
                                      ? "text-yellow-500"
                                      : "text-gray-300"
                                  }`}
                                >
                                  ★
                                </button>
                              ))}

                              <span className="ml-3 text-sm font-bold text-[#62534b]">
                                {rating}/5
                              </span>
                            </div>
                          </div>

                          {/* Comment */}
                          <div className="mt-6">
                            <label
                              htmlFor={`review-${order._id}`}
                              className="mb-2 block text-sm font-bold text-[#30231e]"
                            >
                              Your Review
                            </label>

                            <textarea
                              id={`review-${order._id}`}
                              value={comment}
                              onChange={(event) =>
                                setComment(event.target.value)
                              }
                              placeholder="Tell us about the product quality, delivery and your experience..."
                              rows={4}
                              maxLength={1000}
                              className="w-full rounded-xl border border-[#ead6cc] bg-white p-4 text-[#30231e] outline-none transition focus:border-[#9c4526] focus:ring-2 focus:ring-[#9c4526]/20"
                            />
                          </div>

                          {/* Submit and cancel */}
                          <div className="mt-5 flex flex-wrap gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                handleReviewSubmit(order._id)
                              }
                              disabled={submitting}
                              className="rounded-xl bg-[#9c4526] px-6 py-3 font-bold text-white transition hover:bg-[#602b1b] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                              {submitting
                                ? "Submitting..."
                                : "Submit Review"}
                            </button>

                            <button
                              type="button"
                              onClick={closeReview}
                              disabled={submitting}
                              className="rounded-xl border border-[#ead6cc] bg-white px-6 py-3 font-semibold text-[#62534b] transition hover:bg-[#f3e7df]"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}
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