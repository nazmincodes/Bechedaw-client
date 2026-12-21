import Link from "next/link";
type FooterProps = {
  dark: boolean;
};

export default function Footer({ dark }: FooterProps) {
  return (
    <footer
      className={`border-t ${
        dark
          ? "border-white/10 bg-[#0b0c16]"
          : "border-gray-200 bg-[#e0e0f8]"
      }`}
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:grid-cols-4">
        {/* BRAND */}
        <div>
          <Link href="/" className="text-2xl font-extrabold">
            Beche<span className="text-violet-600">daw.</span>
          </Link>

          <p
            className={`mt-4 max-w-xs text-sm leading-7 ${
              dark ? "text-gray-400" : "text-gray-500"
            }`}
          >
            A smarter way to buy and sell pre-owned products. Discover
            great deals and give products a second life.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="mb-5 font-bold">Quick Links</h3>

          <div
            className={`space-y-3 text-sm ${
              dark ? "text-gray-400" : "text-gray-500"
            }`}
          >
            <p><Link href="/">Home</Link></p>
            <p><Link href="/#categories">Categories</Link></p>
            <p><Link href="/#products">Products</Link></p>
            <p><Link href="/#seller">Become a Seller</Link></p>
          </div>
        </div>

        {/* SUPPORT */}
        <div>
          <h3 className="mb-5 font-bold">Support</h3>

          <div
            className={`space-y-3 text-sm ${
              dark ? "text-gray-400" : "text-gray-500"
            }`}
          >
            <p>Help Center</p>
            <p>Privacy Policy</p>
            <p>Terms & Conditions</p>
            <p>Contact Us</p>
          </div>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h3 className="mb-5 font-bold">Stay Connected</h3>

          <p
            className={`mb-4 text-sm ${
              dark ? "text-gray-400" : "text-gray-500"
            }`}
          >
            Get updates about new products and special deals.
          </p>

          <div className="flex overflow-hidden rounded-xl border border-gray-300">
            <input
              type="email"
              placeholder="Your email"
              className={`min-w-0 flex-1 px-3 py-3 text-sm outline-none ${
                dark
                  ? "bg-[#202135] text-white"
                  : "bg-white text-gray-800"
              }`}
            />

            <button className="bg-violet-600 px-4 text-sm font-bold text-white">
              Join
            </button>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div
        className={`border-t px-5 py-6 text-center text-xs ${
          dark
            ? "border-white/10 text-gray-500"
            : "border-gray-100 text-gray-500"
        }`}
      >
        © 2026 Bechedaw. All rights reserved.
      </div>
    </footer>
  );
}