"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GoogleLogin } from "@react-oauth/google";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const redirectUser = (user: any) => {
    window.dispatchEvent(new Event("auth-change"));

    if (user.role === "ADMIN") {
      router.replace("/dashboard");
    } else if (user.role === "SELLER") {
      router.replace("/seller/dashboard");
    } else {
      router.replace("/dashboard");
    }
  };

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const result = await authClient.signIn.email({
        email,
        password,
      });

      if (result.error) {
        throw new Error(result.error.message || "Login failed.");
      }

      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      if (tokenResult.error || !token) {
        throw new Error("Could not generate authentication token.");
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

      const user = profileResult.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      redirectUser(user);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credential: string) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/auth/google`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ credential }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Google login failed.");
      }

      const token = result.token;
      const user = result.user;

      if (!token || !user) {
        throw new Error("Google login information was not found.");
      }

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      redirectUser(user);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Google login failed. Please try again."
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

        {/* Brand Section */}
        <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#a95332] via-[#82391f] to-[#482014] p-10 text-white md:flex lg:p-14">

          <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full border-[45px] border-white/[0.06]" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full border-[55px] border-white/[0.06]" />

          <Link href="/" className="relative text-3xl font-black tracking-tight">
            Beche<span className="text-[#f5c9ad]">daw.</span>
          </Link>

          <div className="relative py-12">
            <div className="mb-6 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-[#ffe0ce]">
              YOUR TRUSTED MARKETPLACE
            </div>

            <h1 className="mb-6 text-4xl font-extrabold leading-[1.2] lg:text-5xl">
              Welcome Back to
              <span className="mt-2 block text-[#f5c9ad]">
                Smart Shopping!
              </span>
            </h1>

            <p className="max-w-sm text-base leading-8 text-white/80">
              Discover amazing pre-owned products, connect with trusted
              sellers, and enjoy a smarter marketplace experience.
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

        {/* Login Form */}
        <section className="p-6 sm:p-10 lg:p-12">

          <div className="mb-9 flex items-center justify-between">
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

          <div className="mb-8">
            <span className="mb-3 inline-block rounded-full bg-[#f8ece5] px-3 py-1.5 text-xs font-bold tracking-wider text-[#9c4526]">
              WELCOME BACK
            </span>

            <h2 className="text-3xl font-extrabold tracking-tight text-[#30231e] sm:text-4xl">
              Sign In
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#8b7b72]">
              Welcome back! Enter your details to access your account.
            </p>
          </div>

          {/* Google Login */}
          <div className="mb-6">
            <div className="flex justify-center">
              <GoogleLogin
                onSuccess={(response) => {
                  if (response.credential) {
                    handleGoogleSuccess(response.credential);
                  } else {
                    setError("Google credential was not received.");
                  }
                }}
                onError={() => {
                  setError("Google login was unsuccessful.");
                }}
                theme="outline"
                size="large"
                text="continue_with"
                shape="rectangular"
                width="350"
              />
            </div>
          </div>

          {/* Divider */}
          <div className="mb-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#eaded7]" />
            <span className="text-[10px] font-bold tracking-widest text-[#a18f85]">
              OR CONTINUE WITH EMAIL
            </span>
            <div className="h-px flex-1 bg-[#eaded7]" />
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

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

            <div>
              <label className="mb-2 block text-sm font-bold text-[#49372e]">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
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
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-[#9c4526] to-[#78331e] py-4 text-sm font-bold text-white shadow-lg shadow-[#9c4526]/20 transition duration-200 hover:-translate-y-0.5 hover:from-[#87391f] hover:to-[#602b1b] hover:shadow-xl active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing In..." : "Sign In to Your Account"}
            </button>
          </form>

          {/* Create Account */}
          <div className="mt-8 rounded-xl border border-[#ead6cc] bg-[#fcf8f5] px-4 py-4 text-center">
            <p className="text-sm text-[#62534b]">
              Don't have an account?
            </p>

            <Link
              href="/register"
              className="mt-1 inline-block text-sm font-extrabold text-[#9c4526] underline decoration-[#d8a48d] decoration-2 underline-offset-4 transition hover:text-[#602b1b]"
            >
              Create Account →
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
