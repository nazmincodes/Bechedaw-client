import Link from "next/link";
type NavbarProps = {
  dark: boolean;
  setDark: (value: boolean) => void;
};

export default function Navbar({ dark, setDark }: NavbarProps) {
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

          <a
            href="/login"
            className="hidden rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 sm:block"
          >
            Sign In
          </a>
        </div>
      </div>
    </nav>
  );
}