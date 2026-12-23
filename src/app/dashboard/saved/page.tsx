"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Seller = {
  _id: string;
  name: string;
};

type Listing = {
  _id: string;
  title: string;
  description: string;
  price: number;
  condition: string;
  images: string[];
  location: string;
  seller: Seller | string;
};

type SavedItem = {
  _id: string;
  listing: Listing | null;
  createdAt: string;
};

export default function SavedItemsPage() {
  const router = useRouter();

  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState("");
  const [error, setError] = useState("");

  const fetchSavedItems = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/login");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/saved-items`,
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
        throw new Error(result.message || "Failed to load saved items");
      }

      setSavedItems(result.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSavedItems();
  }, []);

  const handleRemove = async (listingId: string) => {
    try {
      setRemovingId(listingId);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/saved-items/${listingId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to remove product");
      }

      setSavedItems((prev) =>
        prev.filter((item) => item.listing?._id !== listingId)
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setRemovingId("");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
        <p className="font-semibold text-violet-600">
          Loading saved items...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-10 dark:bg-gray-950">
      <div className="mx-auto max-w-6xl">

        <Link
          href="/dashboard"
          className="text-sm font-semibold text-violet-600 hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <div className="mb-8 mt-5">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Saved Items
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Products you have saved for later.
          </p>
        </div>

        <div className="mb-7 rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-900">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Total Saved Products
          </p>

          <h2 className="mt-2 text-3xl font-bold text-violet-600">
            {savedItems.length}
          </h2>
        </div>

        {error && (
          <div className="mb-6 rounded-xl bg-red-100 p-4 text-red-600">
            {error}
          </div>
        )}

        {savedItems.length === 0 ? (
          <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm dark:bg-gray-900">
            <div className="mb-4 text-5xl">❤️</div>

            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              No Saved Items Yet
            </h2>

            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Save products you like and find them here later.
            </p>

            <Link
              href="/"
              className="mt-6 inline-block rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white hover:bg-violet-700"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedItems.map((item) => {
              const product = item.listing;

              if (!product) return null;

              return (
                <div
                  key={item._id}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:bg-gray-900"
                >
                  <div className="relative h-52 bg-gray-100 dark:bg-gray-800">
                    {product.images?.[0] ? (
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-5xl">
                        📦
                      </div>
                    )}

                    <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-sm">
                      ❤️ Saved
                    </span>
                  </div>

                  <div className="p-5">
                    <h2 className="truncate text-lg font-bold text-gray-900 dark:text-white">
                      {product.title}
                    </h2>

                    <p className="mt-2 text-xl font-bold text-violet-600">
                      ৳{product.price.toLocaleString("en-BD")}
                    </p>

                    <div className="mt-3 space-y-1 text-sm text-gray-500 dark:text-gray-400">
                      <p>Condition: {product.condition}</p>
                      <p>Location: {product.location}</p>
                    </div>

                    <div className="mt-5">
                      <button
                        onClick={() => handleRemove(product._id)}
                        disabled={removingId === product._id}
                        className="w-full rounded-xl border border-red-200 px-4 py-3 font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-900 dark:hover:bg-red-950"
                      >
                        {removingId === product._id
                          ? "Removing..."
                          : "Remove from Saved"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}