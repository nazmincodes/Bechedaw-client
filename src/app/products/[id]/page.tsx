"use client";

import { useEffect, useState } from "react";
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

export default function ProductDetailsPage() {
    const params = useParams();
    const router = useRouter();

    const id = params.id as string;

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await fetch(
                    `http://localhost:5000/api/listings/${id}`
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

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600" />
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center">
                <h2 className="text-2xl font-bold">Product Not Found</h2>
                <p className="mt-3 text-gray-500">{error}</p>

                <button
                    onClick={() => router.push("/")}
                    className="mt-6 rounded-xl bg-violet-600 px-6 py-3 font-bold text-white"
                >
                    Back to Home
                </button>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[#f5f5fc] px-5 py-12">
            <div className="mx-auto max-w-6xl">
                <button
                    onClick={() => router.push("/")}
                    className="mb-8 font-bold text-violet-600 hover:text-violet-800"
                >
                    ← Back to Home
                </button>

                <div className="grid gap-10 rounded-3xl bg-white p-6 shadow-lg md:grid-cols-2 md:p-10">
                    {/* Product Image */}
                    <div>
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
                            className="h-[350px] w-full rounded-2xl object-cover md:h-[450px]"
                        />
                    </div>

                    {/* Product Information */}
                    <div className="flex flex-col justify-center">
                        <span className="w-fit rounded-full bg-violet-100 px-4 py-2 text-sm font-bold text-violet-700">
                            {product.condition}
                        </span>

                        <p className="mt-5 text-sm font-bold uppercase tracking-wider text-violet-600">
                            {product.category?.name || "General"}
                        </p>

                        <h1 className="mt-3 text-3xl font-extrabold text-gray-900 md:text-4xl">
                            {product.title}
                        </h1>

                        <p className="mt-5 text-3xl font-extrabold text-violet-600">
                            ৳ {product.price.toLocaleString("en-BD")}
                        </p>

                        <div className="my-7 border-t border-gray-200" />

                        <h3 className="text-lg font-bold text-gray-900">
                            Product Description
                        </h3>

                        <p className="mt-3 leading-7 text-gray-600">
                            {product.description}
                        </p>

                        <div className="my-7 border-t border-gray-200" />

                        <div>
                            <h3 className="font-bold text-gray-900">
                                Seller Information
                            </h3>

                            <p className="mt-3 text-gray-600">
                                Name: {product.seller?.name || "Seller"}
                            </p>

                            <p className="mt-2 text-gray-600">
                                Location: {product.location}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}