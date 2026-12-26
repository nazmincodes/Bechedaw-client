"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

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

  const handleLogout = async () => {
    try {
      await authClient.signOut();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      window.dispatchEvent(new Event("auth-change"));

      setUser(null);
      setMobileOpen(false);
      router.push("/");
    }
  };

  const closeMenu = () => setMobileOpen(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Categories", href: "/#categories" },
    { label: "Explore Products", href: "/#products" },
    { label: "Become a Seller", href: "/#seller" },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 border-b backdrop-blur-2xl transition-colors duration-300 ${
        dark
          ? "border-white/10 bg-[#211a17]/95 text-white shadow-lg shadow-black/10"
          : "border-[#ead6cc]/70 bg-white/95 text-[#30231e] shadow-[0_4px_25px_rgba(96,43,27,0.05)]"
      }`}
    >
      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

        {/* Brand */}
        <Link
          href="/"
          onClick={closeMenu}
          className="group flex shrink-0 items-center gap-2.5"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#78351e] via-[#9c4526] to-[#c58f78] text-xl font-black text-white shadow-lg shadow-[#9c4526]/20 transition duration-300 group-hover:-rotate-6 group-hover:scale-105">
            B
          </span>

          <span className="flex flex-col">
            <span className="text-[25px] font-black leading-none tracking-tight">
              Beche<span className="text-[#9c4526]">daw.</span>
            </span>
            <span
              className={`mt-1 text-[10px] font-semibold tracking-[0.17em] ${
                dark ? "text-white/50" : "text-[#8b7b72]"
              }`}
            >
              BUY • SELL • REPEAT
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className={`group relative rounded-full px-4 py-2.5 text-[13px] font-semibold transition-all duration-200 ${
                dark
                  ? "text-white/70 hover:bg-white/10 hover:text-white"
                  : "text-[#62534b] hover:bg-[#9c4526]/[0.07] hover:text-[#9c4526]"
              }`}
            >
              {link.label}
              {index === 0 && (
                <span className="absolute bottom-1 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-[#9c4526]" />
              )}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
            className={`flex h-10 items-center gap-2 rounded-full border px-3.5 text-xs font-semibold transition ${
              dark
                ? "border-white/15 bg-white/[0.06] text-white/80 hover:bg-white/10"
                : "border-[#ead6cc] bg-[#faf7f4] text-[#62534b] hover:border-[#9c4526]/40 hover:text-[#9c4526]"
            }`}
          >
            <span>{dark ? "☀️" : "🌙"}</span>
            {dark ? "Light" : "Dark"}
          </button>

          {user ? (
            <>
              <div className="flex max-w-[145px] items-center gap-2">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#78351e] to-[#c58f78] text-sm font-bold text-white">
                  {user.name?.charAt(0)?.toUpperCase() || "U"}
                </div>
                <span
                  className={`truncate text-sm font-bold ${
                    dark ? "text-white/90" : "text-[#30231e]"
                  }`}
                >
                  {user.name}
                </span>
              </div>

              <Link
                href="/dashboard"
                className="rounded-full bg-gradient-to-r from-[#78351e] to-[#9c4526] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#9c4526]/20 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#9c4526]/30"
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
                  dark
                    ? "border-white/15 text-white/75 hover:border-red-400/40 hover:bg-red-500/10 hover:text-red-300"
                    : "border-[#ead6cc] text-[#8b5140] hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                }`}
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-gradient-to-r from-[#78351e] to-[#9c4526] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#9c4526]/20 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#9c4526]/30"
            >
              Sign In <span className="ml-1">→</span>
            </Link>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
            className={`flex h-10 w-10 items-center justify-center rounded-full border text-base transition ${
              dark
                ? "border-white/15 bg-white/[0.06] hover:bg-white/10"
                : "border-[#ead6cc] bg-[#faf7f4] hover:bg-[#9c4526]/10"
            }`}
          >
            {dark ? "☀️" : "🌙"}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border text-lg transition ${
              dark
                ? "border-white/15 bg-white/[0.06] hover:bg-white/10"
                : "border-[#ead6cc] bg-[#faf7f4] text-[#9c4526] hover:bg-[#9c4526]/10"
            }`}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className={`border-t px-4 pb-5 pt-4 shadow-xl lg:hidden ${
            dark
              ? "border-white/10 bg-[#211a17]"
              : "border-[#ead6cc]/70 bg-white"
          }`}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={`rounded-xl px-4 py-3.5 text-sm font-semibold transition ${
                  dark
                    ? "text-white/75 hover:bg-white/10 hover:text-white"
                    : "text-[#62534b] hover:bg-[#9c4526]/[0.07] hover:text-[#9c4526]"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div
              className={`my-2 border-t ${
                dark ? "border-white/10" : "border-[#ead6cc]"
              }`}
            />

            {user ? (
              <>
                <div className="flex items-center gap-3 px-4 py-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#78351e] to-[#c58f78] font-bold text-white">
                    {user.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-bold ${
                        dark ? "text-white" : "text-[#30231e]"
                      }`}
                    >
                      {user.name}
                    </p>
                    <p
                      className={`truncate text-xs ${
                        dark ? "text-white/45" : "text-[#8b7b72]"
                      }`}
                    >
                      {user.email}
                    </p>
                  </div>
                </div>

                <Link
                  href="/dashboard"
                  onClick={closeMenu}
                  className="mt-2 rounded-full bg-gradient-to-r from-[#78351e] to-[#9c4526] px-5 py-3.5 text-center text-sm font-bold text-white shadow-md shadow-[#9c4526]/20"
                >
                  Go to Dashboard →
                </Link>

                <button
                  onClick={handleLogout}
                  className="mt-2 rounded-full border border-red-500/20 px-5 py-3.5 text-sm font-semibold text-red-500 transition hover:bg-red-500/10"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={closeMenu}
                className="mt-2 rounded-full bg-gradient-to-r from-[#78351e] to-[#9c4526] px-5 py-3.5 text-center text-sm font-bold text-white shadow-md shadow-[#9c4526]/20"
              >
                Sign In →
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

