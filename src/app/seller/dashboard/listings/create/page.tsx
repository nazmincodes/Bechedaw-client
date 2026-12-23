"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Category = {
  _id: string;
  name: string;
};

export default function CreateListingPage() {
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [condition, setCondition] = useState("GOOD");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [images, setImages] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/categories`
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error("Failed to load categories.");
        }

        const categoryData = result.data || [];

        setCategories(categoryData);

        if (categoryData.length > 0) {
          setCategory(categoryData[0]._id);
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load categories."
        );
      } finally {
        setCategoryLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please login first.");
        return;
      }

      if (!category) {
        setError("Please select a category.");
        return;
      }

      setLoading(true);

      const imageArray = images
        .split(",")
        .map((image) => image.trim())
        .filter((image) => image !== "");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/listings`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title,
            description,
            price: Number(price),
            condition,
            category,
            location,
            images: imageArray,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to create listing."
        );
      }

      alert("Product submitted successfully! Waiting for admin approval.");

      router.push("/seller/dashboard/listings");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf7f4] px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-8">
          <Link
            href="/seller/dashboard/listings"
            className="text-sm font-semibold text-[#9c4526] hover:text-[#9c4526]"
          >
            ← Back to My Listings
          </Link>

          <p className="mt-6 text-sm font-bold tracking-wider text-[#9c4526]">
            SELLER PANEL
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-[#30231e]">
            Add New Product
          </h1>

          <p className="mt-2 text-[#8b7b72]">
            Fill in the details below to list your product.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm sm:p-9"
        >
          {error && (
            <div className="mb-6 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-600">
              {error}
            </div>
          )}

          <div className="space-y-6">

            {/* Product Title */}
            <div>
              <label className="mb-2 block text-sm font-bold text-[#62534b]">
                Product Title *
              </label>

              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Example: Samsung Galaxy A52"
                className="w-full rounded-xl border border-[#ead6cc] px-4 py-3 text-[#30231e] outline-none transition focus:border-[#9c4526] focus:ring-2 focus:ring-[#9c4526]"
              />
            </div>

            {/* Description */}
            <div>
              <label className="mb-2 block text-sm font-bold text-[#62534b]">
                Product Description *
              </label>

              <textarea
                required
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your product..."
                className="w-full resize-none rounded-xl border border-[#ead6cc] px-4 py-3 text-[#30231e] outline-none transition focus:border-[#9c4526] focus:ring-2 focus:ring-[#9c4526]"
              />
            </div>

            {/* Price and Condition */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-bold text-[#62534b]">
                  Price (BDT) *
                </label>

                <input
                  type="number"
                  required
                  min="1"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Enter price"
                  className="w-full rounded-xl border border-[#ead6cc] px-4 py-3 text-[#30231e] outline-none transition focus:border-[#9c4526] focus:ring-2 focus:ring-[#9c4526]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#62534b]">
                  Product Condition *
                </label>

                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className="w-full rounded-xl border border-[#ead6cc] bg-white px-4 py-3 text-[#30231e] outline-none focus:border-[#9c4526]"
                >
                  <option value="NEW">New</option>
                  <option value="LIKE_NEW">Like New</option>
                  <option value="GOOD">Good</option>
                  <option value="FAIR">Fair</option>
                </select>
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-bold text-[#62534b]">
                Category *
              </label>

              <select
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                disabled={categoryLoading || categories.length === 0}
                className="w-full rounded-xl border border-[#ead6cc] bg-white px-4 py-3 text-[#30231e] outline-none focus:border-[#9c4526]"
              >
                <option value="">
                  {categoryLoading
                    ? "Loading categories..."
                    : "Select a category"}
                </option>

                {categories.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.name}
                  </option>
                ))}
              </select>

              {!categoryLoading && categories.length === 0 && (
                <p className="mt-2 text-sm text-red-500">
                  No categories found. Please add a category first.
                </p>
              )}
            </div>

            {/* Location */}
            <div>
              <label className="mb-2 block text-sm font-bold text-[#62534b]">
                Location *
              </label>

              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Example: Jatrabari, Dhaka"
                className="w-full rounded-xl border border-[#ead6cc] px-4 py-3 text-[#30231e] outline-none transition focus:border-[#9c4526] focus:ring-2 focus:ring-[#9c4526]"
              />
            </div>

            {/* Images */}
            <div>
              <label className="mb-2 block text-sm font-bold text-[#62534b]">
                Product Image URLs
              </label>

              <textarea
                rows={3}
                value={images}
                onChange={(e) => setImages(e.target.value)}
                placeholder="Paste image URL here. Use commas to add multiple images."
                className="w-full resize-none rounded-xl border border-[#ead6cc] px-4 py-3 text-[#30231e] outline-none transition focus:border-[#9c4526] focus:ring-2 focus:ring-[#9c4526]"
              />

              <p className="mt-2 text-xs text-[#a18f85]">
                Add image URLs separated by commas. You can leave this empty for now.
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-9 flex flex-col-reverse gap-3 border-t border-[#ead6cc] pt-6 sm:flex-row sm:justify-end">
            <Link
              href="/seller/dashboard/listings"
              className="rounded-xl border border-[#ead6cc] px-6 py-3 text-center font-semibold text-[#62534b] transition hover:bg-[#faf7f4]"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={loading || categoryLoading || categories.length === 0}
              className="rounded-xl bg-[#9c4526] px-8 py-3 font-bold text-white shadow-md transition hover:bg-[#602b1b] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit Product"}
            </button>
          </div>

          <p className="mt-5 text-center text-xs text-[#a18f85]">
            Your product will remain pending until an admin approves it.
          </p>
        </form>
      </div>
    </div>
  );
}

