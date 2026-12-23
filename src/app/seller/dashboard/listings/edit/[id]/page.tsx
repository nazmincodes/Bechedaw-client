"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

type Listing = {
  _id: string;
  title: string;
  description: string;
  price: number;
  condition: string;
  location: string;
  status: string;
};

function EditListingContent() {
  const params = useParams();
  const router = useRouter();

  const id = params.id as string;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [condition, setCondition] = useState("GOOD");
  const [location, setLocation] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/listings/my-listings`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load listing.");
        }

        const listings: Listing[] = result.data || [];

        const listing = listings.find((item) => item._id === id);

        if (!listing) {
          throw new Error("Listing not found.");
        }

        if (listing.status !== "PENDING") {
          throw new Error("Only pending listings can be edited.");
        }

        setTitle(listing.title);
        setDescription(listing.description);
        setPrice(String(listing.price));
        setCondition(listing.condition);
        setLocation(listing.location);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchListing();
    }
  }, [id]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/listings/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title,
            description,
            price: Number(price),
            condition,
            location,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to update listing.");
      }

      alert("Product updated successfully!");

      router.push("/seller/dashboard/listings");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf7f4]">
        <p className="font-semibold text-[#9c4526]">
          Loading Product...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf7f4] px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8">
          <Link
            href="/seller/dashboard/listings"
            className="font-semibold text-[#9c4526] hover:text-[#602b1b]"
          >
            ← Back to My Listings
          </Link>

          <h1 className="mt-5 text-3xl font-extrabold text-[#30231e]">
            Edit Product
          </h1>

          <p className="mt-2 text-[#8b7b72]">
            Update your product information.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-[#ead6cc] bg-white p-6 shadow-sm sm:p-8"
        >
          <div>
            <label className="mb-2 block font-semibold text-[#62534b]">
              Product Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full rounded-xl border border-[#ead6cc] px-4 py-3 outline-none focus:border-[#a95738]"
              placeholder="Enter product title"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold text-[#62534b]">
              Description
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={5}
              className="w-full rounded-xl border border-[#ead6cc] px-4 py-3 outline-none focus:border-[#a95738]"
              placeholder="Describe your product"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block font-semibold text-[#62534b]">
                Price (৳)
              </label>

              <input
                type="number"
                min="1"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                className="w-full rounded-xl border border-[#ead6cc] px-4 py-3 outline-none focus:border-[#a95738]"
                placeholder="Enter price"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-[#62534b]">
                Condition
              </label>

              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full rounded-xl border border-[#ead6cc] bg-white px-4 py-3 outline-none focus:border-[#a95738]"
              >
                <option value="NEW">New</option>
                <option value="LIKE_NEW">Like New</option>
                <option value="GOOD">Good</option>
                <option value="FAIR">Fair</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block font-semibold text-[#62534b]">
              Location
            </label>

            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
              className="w-full rounded-xl border border-[#ead6cc] px-4 py-3 outline-none focus:border-[#a95738]"
              placeholder="Enter product location"
            />
          </div>

          <div className="flex flex-col gap-3 pt-4 sm:flex-row">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 rounded-xl bg-[#9c4526] px-6 py-3.5 font-bold text-white transition hover:bg-[#78351e] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Updating..." : "Update Product"}
            </button>

            <Link
              href="/seller/dashboard/listings"
              className="rounded-xl border border-[#ead6cc] px-6 py-3.5 text-center font-semibold text-[#62534b] hover:bg-[#faf7f4]"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function EditListingPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#faf7f4]">
          <p className="font-semibold text-[#9c4526]">
            Loading Product...
          </p>
        </div>
      }
    >
      <EditListingContent />
    </Suspense>
  );
}
