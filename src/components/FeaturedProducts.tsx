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
        const items: SavedItem[] = Array.isArray(result.data)
          ? result.data
          : [];

        const ids = items
          .map((item) => item.listing?._id)
          .filter((id): id is string => Boolean(id));

        setSavedIds(ids);
      } catch {
        console.error("Failed to load saved items");
      }
    };

    fetchSavedItems();
  }, []);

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
        setSavedIds((prev) => prev.filter((id) => id !== listingId));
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
      className={`relative overflow-hidden py-20 sm:py-24 ${
        dark ? "bg-[#211b18]" : "bg-[#faf7f4]"
      }`}
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#9c4526]/[0.05] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-[2px] w-8 rounded-full bg-[#9c4526]" />
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9c4526]">
                Handpicked For You
              </p>
            </div>

            <h2
              className={`text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl ${
                dark ? "text-white" : "text-[#30231e]"
              }`}
            >
              {searchQuery ? "Search Results" : "Featured Products"}
              {!searchQuery && <span className="text-[#9c4526]">.</span>}
            </h2>

            <p
              className={`mt-3 text-sm sm:text-base ${
                dark ? "text-white/50" : "text-[#8b7b72]"
              }`}
            >
              {searchQuery
                ? `Showing results for "${searchQuery}"`
                : "Discover amazing pre-loved finds at better prices."}
            </p>
          </div>

          {searchQuery && (
            <button
              onClick={onClearSearch}
              className="rounded-full border border-[#9c4526]/30 px-5 py-2.5 text-sm font-bold text-[#9c4526] transition hover:bg-[#9c4526] hover:text-white"
            >
              Clear Search ✕
            </button>
          )}
        </div>

        {saveError && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {saveError}
          </div>
        )}

        {loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className={`animate-pulse overflow-hidden rounded-3xl ${
                  dark ? "bg-[#302621]" : "bg-white"
                }`}
              >
                <div className={`h-60 ${dark ? "bg-white/5" : "bg-[#eaded7]"}`} />
                <div className="space-y-3 p-5">
                  <div className={`h-3 w-1/3 rounded ${dark ? "bg-white/10" : "bg-gray-200"}`} />
                  <div className={`h-5 w-4/5 rounded ${dark ? "bg-white/10" : "bg-gray-200"}`} />
                  <div className={`h-4 w-1/2 rounded ${dark ? "bg-white/10" : "bg-gray-200"}`} />
                  <div className={`h-10 rounded-xl ${dark ? "bg-white/10" : "bg-gray-200"}`} />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-center text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div
            className={`rounded-3xl border p-12 text-center ${
              dark
                ? "border-white/10 bg-[#302621]"
                : "border-[#ead6cc] bg-white"
            }`}
          >
            <div className="mb-4 text-5xl">🛍️</div>
            <h3
              className={`text-xl font-bold ${
                dark ? "text-white" : "text-[#30231e]"
              }`}
            >
              {searchQuery
                ? "No Matching Products Found"
                : "No Products Available"}
            </h3>
            <p className="mt-3 text-sm text-[#8b7b72]">
              {searchQuery
                ? "Try another search term or clear your filters."
                : "New products will appear here when available."}
            </p>
          </div>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => {
              const isSaved = savedIds.includes(product._id);

              return (
                <article
                  key={product._id}
                  className={`group overflow-hidden rounded-[24px] border transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(96,43,27,0.13)] ${
                    dark
                      ? "border-white/[0.07] bg-[#302621] hover:border-[#9c4526]/40"
                      : "border-[#ead6cc]/70 bg-white hover:border-[#9c4526]/30"
                  }`}
                >
                  <div className="relative h-60 overflow-hidden bg-[#eee5df]">
                    <img
                      src={
                        product.images?.[0] ||
                        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600"
                      }
                      alt={product.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600";
                      }}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/5" />

                    <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/95 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#78351e] shadow-sm">
                      {product.condition}
                    </span>

                    <button
                      onClick={() => handleSave(product._id)}
                      disabled={savingId === product._id}
                      title={isSaved ? "Remove from Saved" : "Save Product"}
                      aria-label={isSaved ? "Remove from Saved" : "Save Product"}
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg shadow-lg transition hover:scale-110 disabled:opacity-50"
                    >
                      {savingId === product._id ? "..." : isSaved ? "❤️" : "♡"}
                    </button>

                    <div className="absolute bottom-4 left-4 rounded-full bg-black/45 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                      📍 {product.location || "Location unavailable"}
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#9c4526]/[0.09] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#9c4526]">
                        {product.category?.name || "General"}
                      </span>
                      <span
                        className={`truncate text-[11px] ${
                          dark ? "text-white/40" : "text-[#a39389]"
                        }`}
                      >
                        By {product.seller?.name || "Seller"}
                      </span>
                    </div>

                    <h3
                      className={`min-h-[48px] line-clamp-2 text-base font-bold leading-6 transition ${
                        dark
                          ? "text-white group-hover:text-[#d99b7d]"
                          : "text-[#30231e] group-hover:text-[#9c4526]"
                      }`}
                    >
                      {product.title}
                    </h3>

                    <div
                      className={`mt-4 flex items-center justify-between border-t pt-4 ${
                        dark ? "border-white/10" : "border-[#f0e6e0]"
                      }`}
                    >
                      <div>
                        <p
                          className={`text-[10px] font-semibold uppercase tracking-wider ${
                            dark ? "text-white/40" : "text-[#a39389]"
                          }`}
                        >
                          Price
                        </p>
                        <p className="mt-1 text-xl font-black text-[#9c4526]">
                          ৳ {product.price.toLocaleString("en-BD")}
                        </p>
                      </div>

                      <button
                        onClick={() => router.push(`/products/${product._id}`)}
                        className="rounded-full bg-[#9c4526] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-[#9c4526]/15 transition hover:-translate-y-0.5 hover:bg-[#78351e]"
                      >
                        View Details →
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
