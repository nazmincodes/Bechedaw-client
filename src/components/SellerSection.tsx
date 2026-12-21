import Link from "next/link";

export default function SellerSection() {
  return (
    <section id="seller" className="mx-auto max-w-7xl px-5 py-20">
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-violet-700 to-indigo-600 px-8 py-16 text-white md:px-16">
        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border-[45px] border-white/10" />

        <div className="absolute -bottom-40 right-40 h-80 w-80 rounded-full border-[45px] border-white/10" />

        <div className="relative z-10 max-w-2xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-violet-200">
            Turn Your Items Into Cash
          </p>

          <h2 className="text-3xl font-extrabold leading-tight sm:text-5xl">
            Have Something to Sell?
            <br />
            Start Today!
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-violet-100">
            Join our growing community. List your pre-owned products and
            connect with buyers who are looking for great deals.
          </p>

          <Link
            href="/seller/apply"
            className="mt-8 inline-block rounded-full bg-white px-8 py-4 text-sm font-bold text-violet-700 transition hover:-translate-y-1 hover:bg-violet-50"
          >
            Become a Seller →
          </Link>
        </div>
      </div>
    </section>
  );
}