"use client";

import { useEffect, useState, type FormEvent } from "react";

// Components
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import SellerSection from "@/components/SellerSection";
import Footer from "@/components/Footer";

// Product Type
type Product = {
  _id: string;
  title: string;
  description: string;
  price: number;
  condition: string;
  images: string[];
  category: {
    name: string;
  };
  seller: {
    _id: string;
    name: string;
    profileImage?: string;
  };
  location: string;
  status: string;
};

export default function Home() {
  const [dark, setDark] = useState(false);

  // Products
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Filters
  const [selectedCategory, setSelectedCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [location, setLocation] = useState("");
  const [sort, setSort] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalListings, setTotalListings] = useState(0);

  const pageLimit = 8;

  // Fetch Products From Backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();

        if (searchQuery) params.set("search", searchQuery);
        if (selectedCategory) params.set("category", selectedCategory);
        if (condition) params.set("condition", condition);
        if (minPrice) params.set("minPrice", minPrice);
        if (maxPrice) params.set("maxPrice", maxPrice);
        if (location) params.set("location", location);
        if (sort) params.set("sort", sort);

        params.set("page", String(currentPage));
        params.set("limit", String(pageLimit));

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/listings?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error("Failed to load products.");
        }

        const result = await response.json();

        if (result.success) {
          setProducts(result.data);
          setTotalPages(result.pagination?.totalPages || 1);
          setTotalListings(result.pagination?.totalListings || 0);
        } else {
          throw new Error("Unable to retrieve products.");
        }
      } catch (err) {
        console.error("Product Fetch Error:", err);
        setError("Products could not be loaded. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [
    searchQuery,
    selectedCategory,
    condition,
    minPrice,
    maxPrice,
    sort,
    currentPage,
  ]);

  // Handle Search
  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setCurrentPage(1);
    setSearchQuery(searchInput.trim());

    setTimeout(() => {
      document.getElementById("products")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  };

  // Clear All Filters
  const clearFilters = () => {
    setSearchInput("");
    setSearchQuery("");
    setSelectedCategory("");
    setCondition("");
    setMinPrice("");
    setMaxPrice("");
    setSort("");
    setCurrentPage(1);
  };

  // Category List
  const categories = [
    { name: "All categories", id: "" },
    { name: "Electronics", id: "6b23949112816eaa81a8c1f7" },
    { name: "Fashion", id: "6b2a90200f601e8ac2a8b4b3" },
    { name: "Home & Living", id: "6b2a902b0f601e8ac2a8b4b4" },
    { name: "Sports", id: "6b2a903c0f601e8ac2a8b4b6" },
    { name: "Vehicles", id: "6b2a90330f601e8ac2a8b4b5" },
    { name: "Books", id: "6b2a90440f601e8ac2a8b4b7" },
  ];

  return (
    <main
      className={`min-h-screen transition-colors duration-300 ${
        dark
          ? "bg-[#10111d] text-white"
          : "bg-[#f8f9ff] text-[#17172b]"
      }`}
    >
      {/* NAVBAR */}
      <Navbar dark={dark} setDark={setDark} />

      {/* HERO */}
      <Hero dark={dark} />

      {/* SEARCH BAR */}
      <section className="relative z-20 mx-auto -mt-8 max-w-4xl px-5">
        <form
          onSubmit={handleSearch}
          className={`flex flex-col gap-3 rounded-2xl p-3 shadow-xl sm:flex-row ${
            dark ? "bg-[#202135]" : "bg-white"
          }`}
        >
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="What are you looking for?"
            className={`min-w-0 flex-1 rounded-xl px-5 py-4 text-sm outline-none ${
              dark
                ? "bg-[#292b42] text-white placeholder:text-gray-400"
                : "bg-gray-50 text-gray-800"
            }`}
          />

          <button
            type="submit"
            className="rounded-xl bg-violet-600 px-8 py-4 text-sm font-bold text-white transition hover:bg-violet-700"
          >
            Search Products
          </button>
        </form>
      </section>

      {/* ADVANCED FILTERS */}
      <section className="mx-auto max-w-7xl px-5 pt-8">
        <div
          className={`rounded-2xl p-5 shadow-sm ${
            dark ? "bg-[#202135]" : "bg-white"
          }`}
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold">Advanced Filters</h3>
              <p className="mt-1 text-xs text-gray-500">
                Find products according to your preferences.
              </p>
            </div>

            <button
              onClick={clearFilters}
              className="text-sm font-bold text-violet-600 hover:text-violet-700"
            >
              Clear All Filters ✕
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* CONDITION */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Condition
              </label>

              <select
                value={condition}
                onChange={(e) => {
                  setCondition(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 text-sm outline-none"
              >
                <option value="">All Conditions</option>
                <option value="NEW">New</option>
                <option value="LIKE_NEW">Like New</option>
                <option value="GOOD">Good</option>
                <option value="FAIR">Fair</option>
              </select>
            </div>

            {/* MIN PRICE */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Minimum Price (৳)
              </label>

              <input
                type="number"
                min="0"
                value={minPrice}
                onChange={(e) => {
                  setMinPrice(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Minimum price"
                className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 text-sm outline-none"
              />
            </div>

            {/* MAX PRICE */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Maximum Price (৳)
              </label>

              <input
                type="number"
                min="0"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Maximum price"
                className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 text-sm outline-none"
              />
            </div>
            {/* LOCATION FILTER */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Location
              </label>

              <input
                type="text"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Enter city or area"
                className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 text-sm outline-none"
              />
            </div>

            {/* SORT */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Sort Products
              </label>

              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 text-sm outline-none"
              >
                <option value="">Newest First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY FILTER */}
      <section id="categories" className="mx-auto max-w-7xl px-5 pb-2 pt-4 scroll-mt-24">
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.name}
              type="button"
              onClick={() => {
                setSelectedCategory(category.id);
                setCurrentPage(1);
              }}
              className={`shrink-0 rounded-full border px-5 py-3 text-sm font-medium transition-all duration-200 ${
                selectedCategory === category.id
                  ? "border-violet-600 bg-violet-600 text-white shadow-sm"
                  : dark
                    ? "border-gray-700 bg-[#202135] text-gray-300 hover:border-violet-500 hover:text-violet-400"
                    : "border-gray-200 bg-white text-gray-700 hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <FeaturedProducts
        dark={dark}
        products={products}
        loading={loading}
        error={error}
        searchQuery={searchQuery}
        onClearSearch={clearFilters}
      />

      {/* PAGINATION */}
      {!loading && !error && totalListings > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-16">
          <div
            className={`flex flex-col items-center justify-between gap-4 rounded-2xl p-5 sm:flex-row ${
              dark ? "bg-[#202135]" : "bg-white"
            }`}
          >
            <p className="text-sm text-gray-500">
              Total Products:{" "}
              <span className="font-bold text-violet-600">
                {totalListings}
              </span>
              {" | "}Page {currentPage} of {totalPages}
            </p>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentPage((prev) => prev - 1)}
                disabled={currentPage <= 1}
                className="rounded-xl border border-violet-600 px-5 py-2.5 text-sm font-bold text-violet-600 transition hover:bg-violet-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <span className="text-sm font-bold">
                {currentPage} / {totalPages}
              </span>

              <button
                onClick={() => setCurrentPage((prev) => prev + 1)}
                disabled={currentPage >= totalPages}
                className="rounded-xl border border-violet-600 px-5 py-2.5 text-sm font-bold text-violet-600 transition hover:bg-violet-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </section>
      )}

      {/* SELLER SECTION */}
      <SellerSection />

      {/* FOOTER */}
      <Footer dark={dark} />
    </main>
  );
}




