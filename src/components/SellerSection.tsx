import Link from "next/link";

export default function SellerSection() {
  return (
    <section id="seller" className="relative overflow-hidden px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#602b1b] via-[#873b22] to-[#9c4526] px-7 py-14 text-white shadow-2xl shadow-[#78351e]/20 sm:px-12 sm:py-16 lg:px-16 lg:py-20">

          <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border-[55px] border-white/[0.07]" />
          <div className="pointer-events-none absolute -bottom-48 right-1/3 h-96 w-96 rounded-full border-[55px] border-white/[0.06]" />
          <div className="pointer-events-none absolute right-20 top-12 h-32 w-32 rounded-full bg-[#e7b69e]/10 blur-3xl" />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#f5d8c8] backdrop-blur-sm">
                ✦ Turn Your Items Into Cash
              </div>

              <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Have Something
                <br />
                to Sell?
                <span className="text-[#f2c5ac]"> Start Today!</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                Give your pre-loved items a new home. Join our growing
                community, create your listings and connect with buyers
                looking for great deals.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/seller/apply"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-extrabold text-[#78351e] shadow-lg transition hover:-translate-y-1 hover:bg-[#fff3eb] hover:shadow-xl"
                >
                  Become a Seller <span>→</span>
                </Link>

                <span className="text-xs font-medium text-white/65">
                  Start selling with Bechedaw
                </span>
              </div>
            </div>

            <div className="hidden lg:flex">
              <div className="flex h-48 w-48 items-center justify-center rounded-full border border-white/20 bg-white/[0.08] shadow-inner backdrop-blur-sm">
                <div className="flex h-36 w-36 items-center justify-center rounded-full border border-white/20 bg-white/10 text-7xl">
                  🛍️
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
