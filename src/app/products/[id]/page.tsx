"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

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
    name: string;
    profileImage?: string;
  };
  location: string;
};

function ProductDetailsContent() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/listings/${id}`
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Product not found");
        }

        setProduct(result.data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handlePlaceOrder = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    try {
      setPlacingOrder(true);
      setOrderError("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/orders`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            listing: id,
            deliveryAddress,
            phone,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to place order");
      }

      setOrderSuccess(true);
    } catch (err) {
      setOrderError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf7f4]">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#d9b8a9] border-t-[#9c4526]" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#faf7f4]">
        <h2 className="text-3xl font-bold text-[#30231e]">
          Product Not Found
        </h2>
        <p className="mt-3 text-[#8b7b72]">{error}</p>
        <button
          onClick={() => router.push("/")}
          className="mt-6 rounded-xl bg-[#9c4526] px-7 py-3 font-bold text-white"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf7f4] pb-20">

      {/* Top Navigation */}
      <div className="border-b border-[#ead6cc] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <button
            onClick={() => router.push("/")}
            className="text-xl font-extrabold tracking-tight text-[#78351e]"
          >
            Bechedaw<span className="text-[#30231e]">.</span>
          </button>

          <button
            onClick={() => router.push("/")}
            className="rounded-xl border border-[#ead6cc] px-5 py-2.5 text-sm font-bold text-[#62534b] transition hover:border-[#a95738] hover:text-[#9c4526]"
          >
            ← Back to Shop
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 pt-10">

        {/* Breadcrumb */}
        <div className="mb-7 text-sm text-[#8b7b72]">
          Home <span className="mx-2">/</span>
          Products <span className="mx-2">/</span>
          <span className="font-semibold text-[#9c4526]">
            {product.title}
          </span>
        </div>

        {/* Product Section */}
        <div className="grid gap-8 lg:grid-cols-2">

          {/* Product Image */}
          <div className="overflow-hidden rounded-3xl border border-[#ead6cc] bg-white p-4 shadow-sm">
            <div className="relative overflow-hidden rounded-2xl bg-[#f3e7df]">
              <img
                src={
                  product.images?.[0] ||
                  "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800"
                }
                alt={product.title}
                onError={(e) => {
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800";
                }}
                className="h-[350px] w-full object-cover transition duration-500 hover:scale-105 sm:h-[480px]"
              />

              <span className="absolute left-5 top-5 rounded-full bg-[#9c4526] px-4 py-2 text-xs font-bold text-white shadow-lg">
                {product.condition}
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between px-2">
              <p className="text-sm text-[#8b7b72]">
                <span className="mr-2">📍</span>
                {product.location}
              </p>

              <span className="text-xs font-semibold text-green-600">
                ● Available
              </span>
            </div>
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center rounded-3xl border border-[#ead6cc] bg-white p-7 shadow-sm sm:p-10">

            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#f8f1ed] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#78351e]">
                {product.category?.name || "General"}
              </span>

              <span className="text-xs font-semibold text-[#a18f85]">
                Pre-Owned Product
              </span>
            </div>

            <h1 className="mt-7 text-3xl font-extrabold leading-tight text-[#30231e] sm:text-4xl">
              {product.title}
            </h1>

            <p className="mt-5 text-3xl font-extrabold text-[#9c4526]">
              ৳ {product.price.toLocaleString("en-BD")}
            </p>

            <div className="my-7 border-t border-[#ead6cc]" />

            <h3 className="text-lg font-bold text-[#30231e]">
              Product Description
            </h3>

            <p className="mt-3 whitespace-pre-line leading-8 text-[#8b7b72]">
              {product.description}
            </p>

            {/* Seller Card */}
            <div className="mt-8 rounded-2xl bg-[#f8f1ed] p-5">
              <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#a18f85]">
                Seller Information
              </p>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ead6cc] text-xl">
                  👤
                </div>

                <div>
                  <h4 className="font-bold text-[#30231e]">
                    {product.seller?.name || "Seller"}
                  </h4>
                  <p className="mt-1 text-xs text-[#8b7b72]">
                    Verified Marketplace Seller
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Order Section - Full Width */}
        <section className="mt-10 overflow-hidden rounded-3xl border border-[#ead6cc] bg-white shadow-sm">

          <div className="border-b border-[#ead6cc] bg-gradient-to-r from-[#78351e] to-[#9c4526] px-7 py-7 sm:px-10">
            <p className="text-sm font-semibold text-[#d9b8a9]">
              READY TO BUY?
            </p>

            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              Place Your Order
            </h2>

            <p className="mt-2 text-sm text-[#ead6cc]">
              Provide your delivery details to order this product.
            </p>
          </div>

          <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-3">

            {/* Order Form */}
            <div className="lg:col-span-2">

              {orderSuccess ? (
                <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-green-200 bg-green-50 p-10 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
                    ✓
                  </div>

                  <h3 className="mt-5 text-2xl font-extrabold text-green-700">
                    Order Placed Successfully!
                  </h3>

                  <p className="mt-3 text-sm text-green-600">
                    Your order has been submitted successfully.
                  </p>

                  <button
                    onClick={() => router.push("/dashboard/orders")}
                    className="mt-7 rounded-xl bg-green-600 px-8 py-3 font-bold text-white transition hover:bg-green-700"
                  >
                    View My Orders →
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePlaceOrder}>

                  <h3 className="text-xl font-extrabold text-[#30231e]">
                    Delivery Information
                  </h3>

                  <p className="mt-2 text-sm text-[#8b7b72]">
                    Where should we deliver your product?
                  </p>

                  {orderError && (
                    <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                      {orderError}
                    </div>
                  )}

                  <div className="mt-7 grid gap-6 sm:grid-cols-2">

                    <div className="sm:col-span-2">
                      <label className="mb-2 block text-sm font-bold text-[#62534b]">
                        Delivery Address
                      </label>

                      <textarea
                        required
                        value={deliveryAddress}
                        onChange={(e) =>
                          setDeliveryAddress(e.target.value)
                        }
                        placeholder="House, Road, Area, City..."
                        rows={4}
                        className="w-full rounded-xl border border-[#ead6cc] bg-[#faf7f4] px-4 py-4 text-sm text-[#30231e] outline-none transition focus:border-[#a95738] focus:bg-white focus:ring-4 focus:ring-[#ead6cc]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-2 block text-sm font-bold text-[#62534b]">
                        Phone Number
                      </label>

                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="01XXXXXXXXX"
                        className="w-full rounded-xl border border-[#ead6cc] bg-[#faf7f4] px-4 py-4 text-sm text-[#30231e] outline-none transition focus:border-[#a95738] focus:bg-white focus:ring-4 focus:ring-[#ead6cc]"
                      />
                    </div>

                  </div>

                  <button
                    type="submit"
                    disabled={placingOrder}
                    className="mt-8 w-full rounded-xl bg-gradient-to-r from-[#9c4526] to-[#602b1b] py-4 text-base font-extrabold text-white shadow-lg shadow-[#d9b8a9] transition hover:-translate-y-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {placingOrder ? "Placing Your Order..." : "Buy Now →"}
                  </button>

                </form>
              )}
            </div>

            {/* Order Summary */}
            <div className="h-fit rounded-2xl border border-[#ead6cc] bg-[#f8f1ed] p-6">

              <h3 className="text-lg font-extrabold text-[#30231e]">
                Order Summary
              </h3>

              <div className="mt-6 flex items-center gap-4">
                <img
                  src={
                    product.images?.[0] ||
                    "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200"
                  }
                  alt={product.title}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200";
                  }}
                  className="h-16 w-16 rounded-xl object-cover"
                />

                <div className="min-w-0">
                  <h4 className="truncate text-sm font-bold text-[#30231e]">
                    {product.title}
                  </h4>
                  <p className="mt-1 text-xs text-[#8b7b72]">
                    {product.condition}
                  </p>
                </div>
              </div>

              <div className="my-6 border-t border-dashed border-[#d9b8a9]" />

              <div className="flex justify-between text-sm text-[#8b7b72]">
                <span>Product Price</span>
                <span className="font-semibold text-[#30231e]">
                  ৳ {product.price.toLocaleString("en-BD")}
                </span>
              </div>

              <div className="mt-4 flex justify-between text-sm text-[#8b7b72]">
                <span>Delivery Charge</span>
                <span className="font-semibold text-green-600">
                  Not included
                </span>
              </div>

              <div className="my-6 border-t border-dashed border-[#d9b8a9]" />

              <div className="flex items-center justify-between">
                <span className="font-bold text-[#30231e]">
                  Total Amount
                </span>

                <span className="text-2xl font-extrabold text-[#9c4526]">
                  ৳ {product.price.toLocaleString("en-BD")}
                </span>
              </div>

              <div className="mt-6 rounded-xl bg-white p-4">
                <p className="text-xs leading-6 text-[#8b7b72]">
                  🔒 Your order information will be securely submitted to our marketplace.
                </p>
              </div>

            </div>
          </div>
        </section>

      </div>
    </main>
  );
}

export default function ProductDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#faf7f4]">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#d9b8a9] border-t-[#9c4526]" />
        </div>
      }
    >
      <ProductDetailsContent />
    </Suspense>
  );
}
