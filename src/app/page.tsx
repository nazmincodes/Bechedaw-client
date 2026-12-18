"use client";

import { Asap_Condensed } from "next/font/google";
import { useEffect, useState } from "react";

// Category Type
type Category = {
  _id?: string;
  name: string;
  slug?: string;
};

// Product Type
type Product = {
  _id: string;
  title: string;
  description: string;
  price: number;
  condition: string;
  images: string[];
  category: Category;
  seller: {
    _id: string;
    name: string;
    profileImage?: string;
  };
  location: string;
  status: string;
};

// Categories
const categories = [
  {
    name: "Electronics",
    _id: "6b23949112816eaa81a8c1f7",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600",
    count: "Explore Electronics",
  },
  {
    name: "Fashion",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
    count: "Explore Fashion",
  },
  {
    name: "Home & Living",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600",
    count: "Explore Home Products",
  },
  {
    name: "Sports",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600",
    count: "Explore Sports",
  },
];

export default function Home() {
  const [dark, setDark] = useState(false);

  // Backend Products State
  const [products, setProducts] = useState<Product[]>([]);

  // Loading State
  const [loading, setLoading] = useState(true);

  // Error State
  const [error, setError] = useState("");

  // Search States
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  // Fetch Products From Backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
         `http://localhost:5000/api/listings?search=${encodeURIComponent(searchQuery)}&category=${selectedCategory}`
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
  },[searchQuery, selectedCategory]);

  // Handle Product Search
 const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const query = searchInput.trim();

  if (!query) {
    setSearchQuery("");
    return;
  }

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
      <nav
        className={`sticky top-0 z-50 border-b backdrop-blur-xl ${
          dark
            ? "bg-[#10111d]/90 border-white/10"
            : "bg-white/90 border-gray-100"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#" className="text-2xl font-extrabold tracking-tight">
            Beche<span className="text-violet-600">daw.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#" className="text-violet-600">
              Home
            </a>

            <a href="#categories" className="hover:text-violet-600">
              Categories
            </a>

            <a href="#products" className="hover:text-violet-600">
              Explore Products
            </a>

            <a href="#seller" className="hover:text-violet-600">
              Become a Seller
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDark(!dark)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                dark
                  ? "border-white/20 bg-white/10"
                  : "border-gray-200 bg-gray-50"
              }`}
            >
              {dark ? "☀️ Light" : "🌙 Dark"}
            </button>

            <button className="hidden rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 sm:block">
              Sign In
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="px-4 pt-6">
        <div
          className={`relative mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[30px] px-7 py-16 md:grid-cols-2 md:px-14 md:py-20 ${
            dark
              ? "bg-gradient-to-br from-[#20213b] to-[#111322]"
              : "bg-gradient-to-br from-[#eeebff] via-[#f8f7ff] to-[#e7f0ff]"
          }`}
        >
          {/* LEFT CONTENT */}
          <div className="relative z-10">
            <span className="inline-block rounded-full bg-violet-600/10 px-5 py-2 text-xs font-bold tracking-wider text-violet-600">
              ✦ YOUR SMARTER MARKETPLACE
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
              Give Products
              <br />
              <span className="text-violet-600">A Second Life.</span>
            </h1>

            <p
              className={`mt-6 max-w-lg text-base leading-8 ${
                dark ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Discover amazing pre-owned products at affordable prices.
              Buy what you love and sell what you no longer need.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#products"
                className="rounded-full bg-violet-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-1 hover:bg-violet-700"
              >
                Explore Products →
              </a>

              <a
                href="#seller"
                className={`rounded-full border px-7 py-4 text-sm font-bold transition hover:-translate-y-1 ${
                  dark
                    ? "border-white/20 text-white hover:bg-white/10"
                    : "border-violet-200 text-violet-700 hover:bg-white"
                }`}
              >
                Start Selling
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-8">
              <div>
                <h3 className="text-2xl font-extrabold text-violet-600">
                  1.2K+
                </h3>
                <p
                  className={`mt-1 text-xs ${
                    dark ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  Happy Buyers
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-violet-600">
                  850+
                </h3>
                <p
                  className={`mt-1 text-xs ${
                    dark ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  Products Listed
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-violet-600">
                  500+
                </h3>
                <p
                  className={`mt-1 text-xs ${
                    dark ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  Trusted Sellers
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT PRODUCT SHOWCASE */}
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="grid grid-cols-2 gap-4">
              <div className="mt-10 overflow-hidden rounded-3xl shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
                  alt="Headphones"
                  className="h-48 w-full object-cover transition duration-500 hover:scale-110 sm:h-56"
                />
              </div>

              <div className="overflow-hidden rounded-3xl shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
                  alt="Smart Watch"
                  className="h-48 w-full object-cover transition duration-500 hover:scale-110 sm:h-56"
                />
              </div>

              <div className="overflow-hidden rounded-3xl shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
                  alt="Backpack"
                  className="h-48 w-full object-cover transition duration-500 hover:scale-110 sm:h-56"
                />
              </div>

              <div className="mt-[-40px] overflow-hidden rounded-3xl shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
                  alt="Camera"
                  className="h-48 w-full object-cover transition duration-500 hover:scale-110 sm:h-56"
                />
              </div>
            </div>

            <div
              className={`absolute -left-3 top-1/2 rounded-2xl px-4 py-3 shadow-xl sm:-left-8 ${
                dark
                  ? "bg-[#30314a] text-white"
                  : "bg-white text-gray-800"
              }`}
            >
              <p className="text-xs font-bold">✦ Smart Shopping</p>

              <p className="mt-1 text-[10px] text-violet-500">
                Better deals, better choices
              </p>
            </div>
          </div>
        </div>
      </section>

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
      <section id="categories" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-violet-600">
              Explore Collections
            </p>

            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Shop by Category
            </h2>

            <p
              className={`mt-3 text-sm ${
                dark ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Find exactly what you need.
            </p>
          </div>

          <a href="#" className="text-sm font-bold text-violet-600">
            View All →
          </a>
        </div>

    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
  {categories.map((category) => (
    <div
      key={category.name}
      onClick={() => {
        setSelectedCategory(category._id || "");

        document.getElementById("products")?.scrollIntoView({
          behavior: "smooth",
        });
      }}
      className="group relative h-64 overflow-hidden rounded-2xl cursor-pointer"
    >
      <img
        src={category.image}
        alt={category.name}
        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute bottom-0 p-5 text-white">
                <h3 className="text-lg font-bold">{category.name}</h3>

                <p className="mt-1 text-xs text-gray-200">
                  {category.count}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    {/*button*/}
      <div className="mt-6 flex justify-center">
  <button
    onClick={() => setSelectedCategory("")}
    className="rounded-full bg-purple-600 px-6 py-3 text-white transition hover:bg-purple-700"
  >
    View All Products
  </button>
</div>

      {/* FEATURED PRODUCTS */}
      <section
        id="products"
        className={`py-20 ${
          dark ? "bg-[#171827]" : "bg-[#f0f0fa]"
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
                className={`mt-3 text-sm ${
                  dark ? "text-gray-400" : "text-gray-500"
                }`}
              >
                {searchQuery
                  ? `Showing results for "${searchQuery}"`
                  : "Great products. Better prices."}
              </p>
            </div>

            {searchQuery && (
              <button
                onClick={clearSearch}
                className="text-sm font-bold text-violet-600 hover:text-violet-700"
              >
                Clear Search ✕
              </button>
            )}

            <a href="#" className="text-sm font-bold text-violet-600">
              Explore All →
            </a>
          </div>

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
              className={`rounded-2xl py-16 text-center ${
                dark ? "bg-[#222438]" : "bg-white"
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
              {products.map((product) => (
                <div
                  key={product._id}
                  className={`group overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                    dark ? "bg-[#222438]" : "bg-white"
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
                  </div>

                  <div className="p-5">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-violet-600">
                        {product.category?.name || "General"}
                      </span>

                      <span
                        className={`text-xs ${
                          dark ? "text-gray-400" : "text-gray-500"
                        }`}
                      >
                        {product.location}
                      </span>
                    </div>

                    <h3 className="font-bold">{product.title}</h3>

                    <p
                      className={`mt-2 text-xs ${
                        dark ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      Seller: {product.seller?.name || "Seller"}
                    </p>

                    <div className="mt-4">
                      <span className="text-xl font-extrabold text-violet-600">
                        ৳ {product.price.toLocaleString("en-BD")}
                      </span>
                    </div>

                    <button className="mt-5 w-full rounded-xl border border-violet-600 py-3 text-sm font-bold text-violet-600 transition hover:bg-violet-600 hover:text-white">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SELLER SECTION */}
      <section id="seller" className="mx-auto max-w-7xl px-5 py-20">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-violet-700 to-indigo-600 px-8 py-16 text-white md:px-16">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border-[45px] border-white/10" />

          <div className="absolute -bottom-40 right-40 h-80 w-80 rounded-full border-[45px] border-white/10" />

          <div className="relative z-10 max-w-2xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-violet-200">
              Turn Your Items Into Cash
            </p>

            <h2 className="text-3xl font-extrabold leading-tight sm:text-5xl">
              Have Something to Sell?
              <br />
              Start Today!
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-violet-100">
              Join our growing community. List your pre-owned products and
              connect with buyers who are looking for great deals.
            </p>

            <button className="mt-8 rounded-full bg-white px-8 py-4 text-sm font-bold text-violet-700 transition hover:-translate-y-1 hover:bg-violet-50">
              Become a Seller →
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className={`border-t ${
          dark
            ? "border-white/10 bg-[#0b0c16]"
            : "border-gray-200 bg-white"
        }`}
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:grid-cols-4">
          <div>
            <a href="#" className="text-2xl font-extrabold">
              Beche<span className="text-violet-600">daw.</span>
            </a>

            <p
              className={`mt-4 max-w-xs text-sm leading-7 ${
                dark ? "text-gray-400" : "text-gray-500"
              }`}
            >
              A smarter way to buy and sell pre-owned products. Discover
              great deals and give products a second life.
            </p>
          </div>

          <div>
            <h3 className="mb-5 font-bold">Quick Links</h3>

            <div
              className={`space-y-3 text-sm ${
                dark ? "text-gray-400" : "text-gray-500"
              }`}
            >
              <p>
                <a href="#">Home</a>
              </p>
              <p>
                <a href="#categories">Categories</a>
              </p>
              <p>
                <a href="#products">Products</a>
              </p>
              <p>
                <a href="#seller">Become a Seller</a>
              </p>
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-bold">Support</h3>

            <div
              className={`space-y-3 text-sm ${
                dark ? "text-gray-400" : "text-gray-500"
              }`}
            >
              <p>Help Center</p>
              <p>Privacy Policy</p>
              <p>Terms & Conditions</p>
              <p>Contact Us</p>
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-bold">Stay Connected</h3>

            <p
              className={`mb-4 text-sm ${
                dark ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Get updates about new products and special deals.
            </p>

            <div className="flex overflow-hidden rounded-xl border border-gray-300">
              <input
                type="email"
                placeholder="Your email"
                className={`min-w-0 flex-1 px-3 py-3 text-sm outline-none ${
                  dark
                    ? "bg-[#202135] text-white"
                    : "bg-white text-gray-800"
                }`}
              />

              <button className="bg-violet-600 px-4 text-sm font-bold text-white">
                Join
              </button>
            </div>
          </div>
        </div>

        <div
          className={`border-t px-5 py-6 text-center text-xs ${
            dark
              ? "border-white/10 text-gray-500"
              : "border-gray-100 text-gray-500"
          }`}
        >
          © 2026 Bechedaw. All rights reserved.
        </div>
      </footer>
    </main>
  );
}