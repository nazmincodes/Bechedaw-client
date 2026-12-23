"use client";

import { useEffect, useState } from "react";

type Review = {
  _id: string;
  rating: number;
  comment: string;
  createdAt: string;
  buyer?: { name?: string; email?: string };
  seller?: { name?: string; email?: string };
  listing?: { title?: string; price?: number };
};

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState("");

  const fetchReviews = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/reviews/admin/all`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load reviews");
      }

      setReviews(result.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this review?")) {
      return;
    }

    try {
      setDeleting(id);

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/reviews/admin/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete review");
      }

      setReviews((previous) =>
        previous.filter((review) => review._id !== id)
      );
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setDeleting("");
    }
  };

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((total, review) => total + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : "0.0";

  return (
    <main className="min-h-screen bg-[#faf7f4] px-4 py-10 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#30231e] dark:text-white">
              Review Management
            </h1>
            <p className="mt-2 text-[#8b7b72] dark:text-[#a18f85]">
              Monitor and manage buyer reviews.
            </p>
          </div>

          <button
            onClick={fetchReviews}
            className="rounded-xl bg-[#9c4526] px-5 py-3 font-semibold text-white transition hover:bg-[#602b1b]"
          >
            Refresh Reviews
          </button>
        </div>

        <div className="mb-8 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm text-[#8b7b72] dark:text-[#a18f85]">
              Total Reviews
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#30231e] dark:text-white">
              {reviews.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm text-[#8b7b72] dark:text-[#a18f85]">
              Average Rating
            </p>
            <h2 className="mt-2 text-3xl font-bold text-amber-500">
              ★ {averageRating} / 5
            </h2>
          </div>
        </div>

        {loading ? (
          <div className="rounded-2xl bg-white p-10 text-center text-[#8b7b72] dark:bg-gray-900">
            Loading reviews...
          </div>
        ) : error ? (
          <div className="rounded-2xl bg-red-50 p-6 text-center text-red-600 dark:bg-red-950">
            {error}
          </div>
        ) : reviews.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center text-[#8b7b72] dark:bg-gray-900">
            No reviews found.
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-[#ead6cc] bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#f3e7df] text-[#62534b] dark:bg-gray-800 dark:text-gray-300">
                  <tr>
                    <th className="px-5 py-4">Buyer</th>
                    <th className="px-5 py-4">Product</th>
                    <th className="px-5 py-4">Seller</th>
                    <th className="px-5 py-4">Rating</th>
                    <th className="px-5 py-4">Comment</th>
                    <th className="px-5 py-4">Date</th>
                    <th className="px-5 py-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                  {reviews.map((review) => (
                    <tr key={review._id}>
                      <td className="px-5 py-4 text-[#62534b] dark:text-gray-300">
                        <div>{review.buyer?.name || "Unknown"}</div>
                        <div className="text-xs text-[#a18f85]">
                          {review.buyer?.email || ""}
                        </div>
                      </td>

                      <td className="px-5 py-4 font-medium text-[#30231e] dark:text-white">
                        {review.listing?.title || "Deleted Product"}
                      </td>

                      <td className="px-5 py-4 text-[#62534b] dark:text-gray-300">
                        {review.seller?.name || "Unknown"}
                      </td>

                      <td className="px-5 py-4 font-semibold text-amber-500">
                        ★ {review.rating}/5
                      </td>

                      <td className="max-w-xs px-5 py-4 text-[#62534b] dark:text-[#a18f85]">
                        {review.comment}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-[#8b7b72]">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </td>

                      <td className="px-5 py-4">
                        <button
                          onClick={() => handleDelete(review._id)}
                          disabled={deleting === review._id}
                          className="rounded-lg bg-red-100 px-3 py-2 font-semibold text-red-600 transition hover:bg-red-200 disabled:opacity-50 dark:bg-red-950 dark:text-red-400"
                        >
                          {deleting === review._id ? "Deleting..." : "Delete"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}


