"use client";

import { useEffect, useState, type FormEvent } from "react";

// Components
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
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

  // Products State
  const [products, setProducts] = useState<Product[]>([]);

  // Loading State
  const [loading, setLoading] = useState(true);

  // Error State
  const [error, setError] = useState("");

  // Search States
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Category Filter
  const [selectedCategory, setSelectedCategory] = useState("");

  // Fetch Products From Backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:5000/api/listings?search=${encodeURIComponent(
            searchQuery
          )}&category=${selectedCategory}`
        );

        if (!response.ok) {
          throw new Error("Failed to load products.");
        }

        const result = await response.json();

        if (result.success) {
          setProducts(result.data);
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
  }, [searchQuery, selectedCategory]);

  // Handle Search
  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const query = searchInput.trim();

    setSearchQuery(query);

    setTimeout(() => {
      document.getElementById("products")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  };

  // Clear Search
  const clearSearch = () => {
    setSearchInput("");
    setSearchQuery("");
  };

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

      {/* CATEGORIES */}
      <Categories
        dark={dark}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* FEATURED PRODUCTS */}
      <FeaturedProducts
        dark={dark}
        products={products}
        loading={loading}
        error={error}
        searchQuery={searchQuery}
        onClearSearch={clearSearch}
      />

      {/* SELLER SECTION */}
      <SellerSection />

      {/* FOOTER */}
      <Footer dark={dark} />
    </main>
  );
}