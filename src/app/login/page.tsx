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
    <main className="flex min-h-screen items-center justify-center bg-[#f5f6ff] px-5 py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">

        {/* Left Side */}
        <div className="hidden flex-col justify-between bg-gradient-to-br from-violet-700 to-indigo-900 p-12 text-white md:flex">
          <Link href="/" className="text-3xl font-extrabold">
            Beche<span className="text-violet-300">daw.</span>
          </Link>

          <div>
            <h1 className="mb-5 text-4xl font-extrabold leading-tight">
              Welcome Back to Smart Shopping!
            </h1>

            <p className="text-base leading-7 text-violet-100">
              Discover amazing pre-owned products, connect with sellers,
              and enjoy a smarter marketplace experience.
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
            className="mb-10 inline-block text-xl font-extrabold text-violet-700 md:hidden"
          >
            Bechedaw.
          </Link>

          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900">
              Sign In
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Welcome back! Please enter your details.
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
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs font-semibold text-gray-400">
              OR CONTINUE WITH EMAIL
            </span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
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
                  placeholder="Enter your password"
                  required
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

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-violet-600 py-4 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500">
            Do not have an account?{" "}
            <Link
              href="/register"
              className="font-bold text-violet-600 hover:text-violet-700"
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}