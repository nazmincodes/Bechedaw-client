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
    const [accountType, setAccountType] = useState<"USER" | "SELLER">("USER");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (password.length < 6 || !/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
            setError("Password must be at least 6 characters and include uppercase and lowercase letters.");
            return;
        }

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
                throw new Error(
                    "Account created, but token generation failed. Please login."
                );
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
                throw new Error(
                    profileResult.message || "Could not load user profile."
                );
            }

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(profileResult.data));

            window.dispatchEvent(new Event("auth-change"));
            router.push(accountType === "SELLER" ? "/seller/apply" : "/");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#faf7f4] via-[#f5eae3] to-[#ead6cc] px-4 py-10 sm:px-6">

            <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#c77c5d]/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-[#9c4526]/10 blur-3xl" />

            <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[30px] border border-white/70 bg-white shadow-[0_25px_80px_rgba(96,43,27,0.16)] md:grid-cols-2">

                {/* Left Brand Section */}
                <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#a95332] via-[#82391f] to-[#482014] p-10 text-white md:flex lg:p-14">

                    <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full border-[45px] border-white/[0.06]" />
                    <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full border-[55px] border-white/[0.06]" />

                    <Link href="/" className="relative text-3xl font-black tracking-tight">
                        Beche<span className="text-[#f5c9ad]">daw.</span>
                    </Link>

                    <div className="relative py-12">
                        <div className="mb-6 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-[#ffe0ce]">
                            JOIN OUR COMMUNITY
                        </div>

                        <h1 className="mb-6 text-4xl font-extrabold leading-[1.2] lg:text-5xl">
                            Start Your
                            <span className="mt-2 block text-[#f5c9ad]">
                                Marketplace Journey!
                            </span>
                        </h1>

                        <p className="max-w-sm text-base leading-8 text-white/80">
                            Create your account and explore amazing products.
                            Buy and sell pre-owned items with a trusted community.
                        </p>

                        <div className="mt-9 flex items-center gap-3">
                            <div className="h-1.5 w-10 rounded-full bg-[#f5c9ad]" />
                            <div className="h-1.5 w-5 rounded-full bg-white/30" />
                            <div className="h-1.5 w-5 rounded-full bg-white/30" />
                        </div>
                    </div>

                    <p className="relative text-sm font-medium tracking-wide text-white/70">
                        Buy Smart. Sell Easy. Bechedaw.
                    </p>
                </section>

                {/* Registration Form */}
                <section className="p-6 sm:p-10 lg:p-12">

                    <div className="mb-7 flex items-center justify-between">
                        <Link
                            href="/"
                            className="text-2xl font-black tracking-tight text-[#9c4526] md:hidden"
                        >
                            Bechedaw.
                        </Link>

                        <Link
                            href="/"
                            className="ml-auto rounded-full border border-[#ead6cc] px-4 py-2 text-xs font-semibold text-[#62534b] transition hover:border-[#9c4526] hover:bg-[#faf3ef] hover:text-[#9c4526]"
                        >
                            ← Back to Home
                        </Link>
                    </div>

                    <div className="mb-7">
                        <span className="mb-3 inline-block rounded-full bg-[#f8ece5] px-3 py-1.5 text-xs font-bold tracking-wider text-[#9c4526]">
                            CREATE YOUR ACCOUNT
                        </span>

                        <h2 className="text-3xl font-extrabold tracking-tight text-[#30231e] sm:text-4xl">
                            Join Bechedaw
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-[#8b7b72]">
                            Create your account and start buying and selling today.
                        </p>
                    </div>

                    <form onSubmit={handleRegister} className="space-y-4">

                        {/* Full Name */}
                        <div>
                            <label className="mb-2 block text-sm font-bold text-[#49372e]">
                                Full Name
                            </label>

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your full name"
                                required
                                className="w-full rounded-xl border border-[#ead6cc] bg-[#fcf9f7] px-4 py-3.5 text-sm text-[#30231e] placeholder:text-[#b3a39a] outline-none transition duration-200 focus:border-[#9c4526] focus:bg-white focus:ring-4 focus:ring-[#9c4526]/10"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="mb-2 block text-sm font-bold text-[#49372e]">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                                className="w-full rounded-xl border border-[#ead6cc] bg-[#fcf9f7] px-4 py-3.5 text-sm text-[#30231e] placeholder:text-[#b3a39a] outline-none transition duration-200 focus:border-[#9c4526] focus:bg-white focus:ring-4 focus:ring-[#9c4526]/10"
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="mb-2 block text-sm font-bold text-[#49372e]">
                                Phone Number
                            </label>

                            <input
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="Enter your phone number"
                                required
                                className="w-full rounded-xl border border-[#ead6cc] bg-[#fcf9f7] px-4 py-3.5 text-sm text-[#30231e] placeholder:text-[#b3a39a] outline-none transition duration-200 focus:border-[#9c4526] focus:bg-white focus:ring-4 focus:ring-[#9c4526]/10"
                            />
                        </div>

                        {/* Account Type */}
                        <div>
                            <label className="mb-2 block text-sm font-bold text-[#49372e]">Account Type</label>
                            <div className="grid grid-cols-2 gap-3">
                                <button type="button" onClick={() => setAccountType("USER")} className={`rounded-xl border px-4 py-3 text-sm font-semibold ${accountType === "USER" ? "border-[#9c4526] bg-[#f8ece5] text-[#9c4526]" : "border-[#ead6cc] text-[#62534b]"}`}>Buyer</button>
                                <button type="button" onClick={() => setAccountType("SELLER")} className={`rounded-xl border px-4 py-3 text-sm font-semibold ${accountType === "SELLER" ? "border-[#9c4526] bg-[#f8ece5] text-[#9c4526]" : "border-[#ead6cc] text-[#62534b]"}`}>Seller</button>
                            </div>
                            {accountType === "SELLER" && <p className="mt-2 text-xs text-[#8b7b72]">Seller access starts after admin approval.</p>}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="mb-2 block text-sm font-bold text-[#49372e]">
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
                                    className="w-full rounded-xl border border-[#ead6cc] bg-[#fcf9f7] px-4 py-3.5 pr-20 text-sm text-[#30231e] placeholder:text-[#b3a39a] outline-none transition duration-200 focus:border-[#9c4526] focus:bg-white focus:ring-4 focus:ring-[#9c4526]/10"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-bold text-[#9c4526] transition hover:bg-[#f8ece5] hover:text-[#602b1b]"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>

                            <p className="mt-2 text-xs text-[#a18f85]">
                                At least 6 characters, including uppercase and lowercase letters.
                            </p>
                        </div>

                        {/* Error */}
                        {error && (
                            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                                {error}
                            </div>
                        )}

                        {/* Register Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-xl bg-gradient-to-r from-[#9c4526] to-[#78331e] py-4 text-sm font-bold text-white shadow-lg shadow-[#9c4526]/20 transition duration-200 hover:-translate-y-0.5 hover:from-[#87391f] hover:to-[#602b1b] hover:shadow-xl active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Creating Account..." : "Create Your Account"}
                        </button>

                    </form>

                    {/* Login Link */}
                    <div className="mt-7 rounded-xl border border-[#ead6cc] bg-[#fcf8f5] px-4 py-4 text-center">
                        <p className="text-sm text-[#62534b]">
                            Already have an account?
                        </p>

                        <Link
                            href="/login"
                            className="mt-1 inline-block text-sm font-extrabold text-[#9c4526] underline decoration-[#d8a48d] decoration-2 underline-offset-4 transition hover:text-[#602b1b]"
                        >
                            Sign In →
                        </Link>
                    </div>

                    <p className="mt-7 text-center text-xs text-[#a18f85]">
                        © 2026 Bechedaw. All rights reserved.
                    </p>

                </section>
            </div>
        </main>
    );
}