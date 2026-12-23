"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Category = {
  name: string;
};

type Product = {
  _id: string;
  title: string;
  price: number;
  condition: string;
  images: string[];
  category: Category;
  seller: {
    name: string;
  };
  location: string;
};

type SavedItem = {
  _id: string;
  listing: {
    _id: string;
  } | null;
};

type FeaturedProductsProps = {
  dark: boolean;
  products: Product[];
  loading: boolean;
  error: string;
  searchQuery: string;
  onClearSearch: () => void;
};

export default function FeaturedProducts({
  dark,
  products,
  loading,
  error,
  searchQuery,
  onClearSearch,
}: FeaturedProductsProps) {
  const router = useRouter();

  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [savingId, setSavingId] = useState("");
  const [saveError, setSaveError] = useState("");

  // Load Saved Items
  useEffect(() => {
    const fetchSavedItems = async () => {
      const token = localStorage.getItem("token");

      if (!token) return;

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/saved-items`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) return;

        const result = await response.json();

        const ids = (result.data as SavedItem[])
          .map((item) => item.listing?._id)
          .filter((id): id is string => Boolean(id));

        setSavedIds(ids);
      } catch {
        console.error("Failed to load saved items");
      }
    };

    fetchSavedItems();
  }, []);

  // Save / Remove Product
  const handleSave = async (listingId: string) => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    try {
      setSavingId(listingId);
      setSaveError("");

      const isSaved = savedIds.includes(listingId);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/saved-items/${listingId}`,
        {
          method: isSaved ? "DELETE" : "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
      }

      if (isSaved) {
        setSavedIds((prev) =>
          prev.filter((id) => id !== listingId)
        );
      } else {
        setSavedIds((prev) => [...prev, listingId]);
      }
    } catch (err) {
      setSaveError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setSavingId("");
    }
  };

  return (
    <section
      id="products"
      className={`py-20 ${dark ? "bg-[#171827]" : "bg-[#f0f0fa]"
        }`}
    >
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-violet-600">
              Handpicked For You
            </p>

            <h2 className="text-3xl font-extrabold sm:text-4xl">
              {searchQuery ? "Search Results" : "Featured Products"}
            </h2>

            <p
              className={`mt-3 text-sm ${dark ? "text-gray-400" : "text-gray-500"
                }`}
            >
              {searchQuery
                ? `Showing results for "${searchQuery}"`
                : "Great products. Better prices."}
            </p>
          </div>

          {searchQuery && (
            <button
              onClick={onClearSearch}
              className="text-sm font-bold text-violet-600 hover:text-violet-700"
            >
              Clear Search ✕
            </button>
          )}
        </div>

        {/* SAVE ERROR */}
        {saveError && (
          <div className="mb-5 rounded-xl bg-red-100 p-4 text-sm text-red-600">
            {saveError}
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="py-16 text-center">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600"></div>

            <p className="mt-5 text-sm text-violet-600">
              Loading Products...
            </p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="rounded-2xl bg-red-100 p-8 text-center text-red-700">
            {error}
          </div>
        )}

        {/* EMPTY PRODUCTS */}
        {!loading && !error && products.length === 0 && (
          <div
            className={`rounded-2xl py-16 text-center ${dark ? "bg-[#222438]" : "bg-white"
              }`}
          >
            <h3 className="text-xl font-bold">
              {searchQuery
                ? "No Matching Products Found"
                : "No Products Available"}
            </h3>

            <p className="mt-3 text-sm text-gray-500">
              {searchQuery
                ? "Try searching with another product name."
                : "New products will appear here when available."}
            </p>
          </div>
        )}

        {/* PRODUCT CARDS */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => {
              const isSaved = savedIds.includes(product._id);

              return (
                <div
                  key={product._id}
                  className={`group overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${dark ? "bg-[#222438]" : "bg-white"
                    }`}
                >
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={
                        product.images?.[0] ||
                        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600"
                      }
                      alt={product.title}
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600";
                      }}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />

                    <span className="absolute left-4 top-4 rounded-full bg-violet-600 px-3 py-1.5 text-[10px] font-bold text-white">
                      {product.condition}
                    </span>

                    {/* SAVE BUTTON */}
                    <button
                      onClick={() => handleSave(product._id)}
                      disabled={savingId === product._id}
                      title={isSaved ? "Remove from Saved" : "Save Product"}
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl shadow-lg transition hover:scale-110 disabled:opacity-50"
                    >
                      {savingId === product._id
                        ? "..."
                        : isSaved
                          ? "❤️"
                          : "🤍"}
                    </button>
                  </div>

                  <div className="p-5">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-violet-600">
                        {product.category?.name || "General"}
                      </span>

                      <span
                        className={`text-xs ${dark ? "text-gray-400" : "text-gray-500"
                          }`}
                      >
                        {product.location}
                      </span>
                    </div>

                    <h3 className="font-bold">{product.title}</h3>

                    <p
                      className={`mt-2 text-xs ${dark ? "text-gray-400" : "text-gray-500"
                        }`}
                    >
                      Seller: {product.seller?.name || "Seller"}
                    </p>

                    <div className="mt-4">
                      <span className="text-xl font-extrabold text-violet-600">
                        ৳ {product.price.toLocaleString("en-BD")}
                      </span>
                    </div>

                    <button
                      onClick={() => router.push(`/products/${product._id}`)}
                      className="mt-5 w-full rounded-xl border border-violet-600 py-3 text-sm font-bold text-violet-600 transition hover:bg-violet-600 hover:text-white"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}