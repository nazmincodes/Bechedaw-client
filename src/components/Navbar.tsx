"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type NavbarProps = {
  dark: boolean;
  setDark: (value: boolean) => void;
};

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

export default function Navbar({ dark, setDark }: NavbarProps) {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const syncUser = () => {
      const savedUser = localStorage.getItem("user");

      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch {
          localStorage.removeItem("user");
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    syncUser();

    window.addEventListener("auth-change", syncUser);
    window.addEventListener("storage", syncUser);

    return () => {
      window.removeEventListener("auth-change", syncUser);
      window.removeEventListener("storage", syncUser);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.dispatchEvent(new Event("auth-change"));

    setUser(null);
    router.push("/");
  };

  return (
    <nav
      className={`sticky top-0 z-50 border-b backdrop-blur-xl ${
        dark
          ? "bg-[#10111d]/90 border-white/10"
          : "bg-white/90 border-gray-100"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

        <Link href="/" className="text-2xl font-extrabold tracking-tight">
          Beche<span className="text-violet-600">daw.</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium md:flex">
          <Link href="/" className="text-violet-600">
            Home
          </Link>

          <Link href="/#categories" className="hover:text-violet-600">
            Categories
          </Link>

          <Link href="/#products" className="hover:text-violet-600">
            Explore Products
          </Link>

          <Link href="/#seller" className="hover:text-violet-600">
            Become a Seller
          </Link>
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

          {user ? (
            <div className="flex items-center gap-3">

              <span
                className={`hidden text-sm font-bold sm:block ${
                  dark ? "text-white" : "text-gray-800"
                }`}
              >
                Hi, {user.name}
              </span>

              <Link
                href="/dashboard"
                className="rounded-full bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="rounded-full bg-red-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
              >
                Logout
              </button>

            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              Sign In
            </Link>
          )}

        </div>
      </div>
    </nav>
  );
}