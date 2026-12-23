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

type Seller = {
  _id: string;
  name: string;
  email: string;
};

type Review = {
  _id: string;
  listing: Listing | null;
  seller: Seller | null;
  rating: number;
  comment: string;
  createdAt: string;
};

export default function MyReviewsPage() {
  const router = useRouter();

  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          router.push("/login");
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/reviews/my-reviews`,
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

    fetchReviews();
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
        <p className="text-lg font-semibold text-violet-600">
          Loading your reviews...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-10 dark:bg-gray-950">
      <div className="mx-auto max-w-5xl">

        <div className="mb-8">
          <Link
            href="/dashboard"
            className="text-sm font-semibold text-violet-600 hover:underline"
          >
            ← Back to Dashboard
          </Link>

          <h1 className="mt-4 text-3xl font-bold text-gray-900 dark:text-white">
            My Reviews
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            All the reviews you have shared with our community.
          </p>
        </div>

        <div className="mb-6 rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-900">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Total Reviews
          </p>

          <h2 className="mt-2 text-3xl font-bold text-violet-600">
            {reviews.length}
          </h2>
        </div>

        {error && (
          <div className="mb-6 rounded-xl bg-red-100 p-4 text-red-600">
            {error}
          </div>
        )}

        {reviews.length === 0 ? (
          <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm dark:bg-gray-900">
            <div className="mb-4 text-5xl">⭐</div>

            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              No Reviews Yet
            </h2>

            <p className="mt-2 text-gray-500 dark:text-gray-400">
              You have not submitted any product reviews yet.
            </p>

            <Link
              href="/"
              className="mt-6 inline-block rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white hover:bg-violet-700"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {reviews.map((review) => (
              <div
                key={review._id}
                className="flex flex-col gap-5 rounded-2xl bg-white p-5 shadow-sm dark:bg-gray-900 sm:flex-row"
              >
                <div className="h-36 w-full shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:w-40">
                  {review.listing?.images?.[0] ? (
                    <img
                      src={review.listing.images[0]}
                      alt={review.listing.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-4xl">
                      📦
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                    {review.listing?.title || "Product unavailable"}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Seller: {review.seller?.name || "Unknown"}
                  </p>

                  <p className="mt-3 text-lg tracking-wide">
                    {"⭐".repeat(review.rating)}
                    <span className="ml-2 text-sm text-gray-500">
                      {review.rating}/5
                    </span>
                  </p>

                  <p className="mt-3 text-gray-700 dark:text-gray-300">
                    {review.comment}
                  </p>

                  <p className="mt-4 text-xs text-gray-400">
                    Reviewed on:{" "}
                    {new Date(review.createdAt).toLocaleDateString("en-GB")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}