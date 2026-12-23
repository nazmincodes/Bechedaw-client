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
  const [mobileOpen, setMobileOpen] = useState(false);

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
    setMobileOpen(false);
    router.push("/");
  };

  const closeMenu = () => setMobileOpen(false);

  return (
    <nav
      className={`sticky top-0 z-50 border-b backdrop-blur-xl ${
        dark
          ? "bg-[#10111d]/95 border-white/10 text-white"
          : "bg-white/95 border-gray-100 text-gray-900"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="shrink-0 text-2xl font-extrabold tracking-tight"
        >
          Beche<span className="text-violet-600">daw.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 text-sm font-medium lg:flex xl:gap-8">
          <Link href="/" className="text-violet-600">
            Home
          </Link>

          <Link href="/#categories" className="transition hover:text-violet-600">
            Categories
          </Link>

          <Link href="/#products" className="transition hover:text-violet-600">
            Explore Products
          </Link>

          <Link href="/#seller" className="transition hover:text-violet-600">
            Become a Seller
          </Link>
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={() => setDark(!dark)}
            className={`rounded-full border px-3 py-2 text-sm transition ${
              dark
                ? "border-white/20 bg-white/10 hover:bg-white/20"
                : "border-gray-200 bg-gray-50 hover:bg-gray-100"
            }`}
          >
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>

          {user ? (
            <>
              <span className="max-w-32 truncate text-sm font-bold">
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
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
            className={`rounded-full border px-3 py-2 text-sm ${
              dark
                ? "border-white/20 bg-white/10"
                : "border-gray-200 bg-gray-50"
            }`}
          >
            {dark ? "☀️" : "🌙"}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border text-xl ${
              dark
                ? "border-white/20 bg-white/10"
                : "border-gray-200 bg-gray-50"
            }`}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className={`border-t px-4 pb-5 pt-3 lg:hidden ${
            dark
              ? "border-white/10 bg-[#10111d]"
              : "border-gray-100 bg-white"
          }`}
        >
          <div className="flex flex-col gap-1 text-sm font-medium">

            <Link
              href="/"
              onClick={closeMenu}
              className="rounded-lg px-4 py-3 text-violet-600 hover:bg-violet-500/10"
            >
              Home
            </Link>

            <Link
              href="/#categories"
              onClick={closeMenu}
              className="rounded-lg px-4 py-3 hover:bg-violet-500/10"
            >
              Categories
            </Link>

            <Link
              href="/#products"
              onClick={closeMenu}
              className="rounded-lg px-4 py-3 hover:bg-violet-500/10"
            >
              Explore Products
            </Link>

            <Link
              href="/#seller"
              onClick={closeMenu}
              className="rounded-lg px-4 py-3 hover:bg-violet-500/10"
            >
              Become a Seller
            </Link>

            <div className="my-2 border-t border-gray-500/20" />

            {user ? (
              <>
                <p className="px-4 py-2 font-bold">
                  Hi, {user.name}
                </p>

                <Link
                  href="/dashboard"
                  onClick={closeMenu}
                  className="rounded-full bg-violet-600 px-4 py-3 text-center font-semibold text-white"
                >
                  Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="mt-2 rounded-full bg-red-500 px-4 py-3 font-semibold text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={closeMenu}
                className="rounded-full bg-violet-600 px-4 py-3 text-center font-semibold text-white"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
