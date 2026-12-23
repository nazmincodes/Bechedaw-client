"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const result = await authClient.signUp.email({
                name,
                email,
                password,
                phone,
            } as any);

            if (result.error) {
                throw new Error(result.error.message || "Registration failed.");
            }

            const tokenResult = await authClient.token();
            const token = tokenResult.data?.token;

            if (tokenResult.error || !token) {
                throw new Error("Account created, but token generation failed. Please login.");
            }

            const profileResponse = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/users/me`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const profileResult = await profileResponse.json();

            if (!profileResponse.ok || !profileResult.success) {
                throw new Error(profileResult.message || "Could not load user profile.");
            }

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(profileResult.data));

            window.dispatchEvent(new Event("auth-change"));
            router.push("/");
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#f5f6ff] px-5 py-12">

            <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">

                {/* Left Side */}
                <div className="hidden flex-col justify-between bg-gradient-to-br from-violet-700 to-indigo-900 p-12 text-white md:flex">

                    <Link href="/" className="text-3xl font-extrabold">
                        Beche<span className="text-violet-300">daw.</span>
                    </Link>

                    <div>
                        <h1 className="mb-5 text-4xl font-extrabold leading-tight">
                            Join Our Growing Marketplace!
                        </h1>

                        <p className="text-base leading-7 text-violet-100">
                            Create your account and discover amazing products.
                            Buy and sell pre-owned items with ease.
                        </p>
                    </div>

                    <p className="text-sm text-violet-200">
                        Buy Smart. Sell Easy. Bechedaw.
                    </p>

                </div>

                {/* Right Side */}
                <div className="p-8 sm:p-12">

                    <Link
                        href="/"
                        className="mb-8 inline-block text-xl font-extrabold text-violet-700 md:hidden"
                    >
                        Bechedaw.
                    </Link>

                    <div className="mb-7">
                        <h2 className="text-3xl font-extrabold text-gray-900">
                            Create Account
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Join Bechedaw and start your journey.
                        </p>
                    </div>

                    <form onSubmit={handleRegister} className="space-y-4">

                        {/* Name */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Full Name
                            </label>

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your full name"
                                required
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-900 outline-none transition focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-100"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-900 outline-none transition focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-100"
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Phone Number
                            </label>

                            <input
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="Enter your phone number"
                                required
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-900 outline-none transition focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-100"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Create a password"
                                    required
                                    minLength={6}
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 pr-20 text-sm text-gray-900 outline-none transition focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-100"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-violet-600"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        {/* Error */}
                        {error && (
                            <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                                {error}
                            </div>
                        )}

                        {/* Register Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-xl bg-violet-600 py-4 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Creating Account..." : "Create Account"}
                        </button>

                    </form>

                    <p className="mt-7 text-center text-sm text-gray-500">
                        Already have an account?{" "}
                        <Link
                            href="/login"
                            className="font-bold text-violet-600 hover:text-violet-700"
                        >
                            Sign In
                        </Link>
                    </p>

                </div>
            </div>
        </main>
    );
}