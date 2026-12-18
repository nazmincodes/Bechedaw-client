type HeroProps = {
  dark: boolean;
};

export default function Hero({ dark }: HeroProps) {
  return (
    <section className="px-4 pt-6">
      <div
        className={`relative mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[30px] px-7 py-16 md:grid-cols-2 md:px-14 md:py-20 ${
          dark
            ? "bg-gradient-to-br from-[#20213b] to-[#111322]"
            : "bg-gradient-to-br from-[#e0d9f5] via-[#b9b4e3] to-[#8db1ef]"
        }`}
      >
        {/* LEFT CONTENT */}
        <div className="relative z-10">
          <span className="inline-block rounded-full bg-violet-600/10 px-5 py-2 text-xs font-bold tracking-wider text-violet-600">
            ✦ YOUR SMARTER MARKETPLACE
          </span>

          <h1 className="mt-7 text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
            Give Products
            <br />
            <span className="text-violet-600">A Second Life.</span>
          </h1>

          <p
            className={`mt-6 max-w-lg text-base leading-8 ${
              dark ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Discover amazing pre-owned products at affordable prices.
            Buy what you love and sell what you no longer need.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#products"
              className="rounded-full bg-violet-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-1 hover:bg-violet-700"
            >
              Explore Products →
            </a>

            <a
              href="#seller"
              className={`rounded-full border px-7 py-4 text-sm font-bold transition hover:-translate-y-1 ${
                dark
                  ? "border-white/20 text-white hover:bg-white/10"
                  : "border-violet-200 text-violet-700 hover:bg-white"
              }`}
            >
              Start Selling
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-8">
            <div>
              <h3 className="text-2xl font-extrabold text-violet-600">
                1.2K+
              </h3>
              <p className={`mt-1 text-xs ${dark ? "text-gray-400" : "text-gray-500"}`}>
                Happy Buyers
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-violet-600">
                850+
              </h3>
              <p className={`mt-1 text-xs ${dark ? "text-gray-400" : "text-gray-500"}`}>
                Products Listed
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-violet-600">
                500+
              </h3>
              <p className={`mt-1 text-xs ${dark ? "text-gray-400" : "text-gray-500"}`}>
                Trusted Sellers
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT PRODUCT SHOWCASE */}
        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="grid grid-cols-2 gap-4">
            <div className="mt-10 overflow-hidden rounded-3xl shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
                alt="Headphones"
                className="h-48 w-full object-cover transition duration-500 hover:scale-110 sm:h-56"
              />
            </div>

            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
                alt="Smart Watch"
                className="h-48 w-full object-cover transition duration-500 hover:scale-110 sm:h-56"
              />
            </div>

            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
                alt="Backpack"
                className="h-48 w-full object-cover transition duration-500 hover:scale-110 sm:h-56"
              />
            </div>

            <div className="mt-[-40px] overflow-hidden rounded-3xl shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
                alt="Camera"
                className="h-48 w-full object-cover transition duration-500 hover:scale-110 sm:h-56"
              />
            </div>
          </div>

          <div
            className={`absolute -left-3 top-1/2 rounded-2xl px-4 py-3 shadow-xl sm:-left-8 ${
              dark
                ? "bg-[#30314a] text-white"
                : "bg-white text-gray-800"
            }`}
          >
            <p className="text-xs font-bold">✦ Smart Shopping</p>

            <p className="mt-1 text-[10px] text-violet-500">
              Better deals, better choices
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}