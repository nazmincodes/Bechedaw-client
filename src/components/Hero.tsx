"use client";

import { useEffect, useState } from "react";

type HeroProps = {
  dark: boolean;
};

const slides = [
  {
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200",
    title: "Discover Amazing Electronics",
    subtitle: "Find quality gadgets at affordable prices.",
    tag: "TECH & GADGETS",
  },
  {
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
    title: "Style That Tells Your Story",
    subtitle: "Explore fashion finds that match your personality.",
    tag: "FASHION & LIFESTYLE",
  },
  {
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1200",
    title: "Make Your Space Beautiful",
    subtitle: "Discover lovely pieces for your home.",
    tag: "HOME & LIVING",
  },
  {
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200",
    title: "Find Something Extraordinary",
    subtitle: "Explore great deals on quality pre-owned products.",
    tag: "SMARTER SHOPPING",
  },
];

export default function Hero({ dark }: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className={`relative overflow-hidden px-4 py-10 transition-colors duration-500 sm:px-6 lg:py-16 ${
        dark
          ? "bg-gradient-to-br from-[#211a17] via-[#30231e] to-[#482014]"
          : "bg-gradient-to-br from-[#f8f1ed] via-[#faf7f4] to-[#ead6cc]"
      }`}
    >
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#9c4526]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#c58f78]/20 blur-3xl" />

      <div
        className={`relative mx-auto max-w-7xl overflow-hidden rounded-[28px] border shadow-2xl shadow-[#602b1b]/10 sm:rounded-[36px] ${
          dark
            ? "border-white/10 bg-gradient-to-br from-[#30231e] to-[#211a17]"
            : "border-[#ead6cc] bg-gradient-to-br from-white via-[#fffaf7] to-[#f8f1ed]"
        }`}
      >
        <div className="grid items-center lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <div className="relative z-10 px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#9c4526]/20 bg-[#9c4526]/10 px-4 py-2.5">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#9c4526]" />
              <span className="text-xs font-extrabold tracking-[0.18em] text-[#9c4526]">
                WELCOME TO BECHEDAW
              </span>
            </div>

            <h1
              className={`mt-7 text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl ${
                dark ? "text-white" : "text-[#30231e]"
              }`}
            >
              Discover More.
              <br />
              <span className="bg-gradient-to-r from-[#78351e] via-[#9c4526] to-[#c58f78] bg-clip-text text-transparent">
                Spend Smarter.
              </span>
            </h1>

            <p
              className={`mt-6 max-w-lg text-sm leading-8 sm:text-base ${
                dark ? "text-[#d9c8bd]" : "text-[#62534b]"
              }`}
            >
              Explore amazing pre-owned products, discover incredible deals,
              and give quality items a second life. Buy and sell with
              confidence on Bechedaw.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#products"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#9c4526] to-[#78351e] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#9c4526]/25 transition-all duration-300 hover:-translate-y-1 hover:from-[#78351e] hover:to-[#602b1b] hover:shadow-xl"
              >
                Explore Products
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="#seller"
                className={`inline-flex items-center gap-2 rounded-full border px-7 py-4 text-sm font-bold transition-all duration-300 hover:-translate-y-1 ${
                  dark
                    ? "border-white/20 bg-white/5 text-white hover:border-[#c58f78] hover:bg-white/10"
                    : "border-[#d9b8a9] bg-white text-[#78351e] hover:border-[#9c4526] hover:bg-[#f8f1ed]"
                }`}
              >
                Start Selling <span>↗</span>
              </a>
            </div>

            <div
              className={`mt-11 grid grid-cols-2 gap-5 border-t pt-8 ${
                dark ? "border-white/10" : "border-[#ead6cc]"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#9c4526] to-[#78351e] text-lg text-white shadow-md shadow-[#9c4526]/20">
                  ✓
                </div>
                <div>
                  <h3 className={`text-sm font-bold ${dark ? "text-white" : "text-[#30231e]"}`}>
                    Quality Finds
                  </h3>
                  <p className={`mt-1 text-xs leading-5 ${dark ? "text-[#c5b4aa]" : "text-[#8b7b72]"}`}>
                    Discover great products.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#9c4526] to-[#78351e] text-xl text-white shadow-md shadow-[#9c4526]/20">
                  ♡
                </div>
                <div>
                  <h3 className={`text-sm font-bold ${dark ? "text-white" : "text-[#30231e]"}`}>
                    Smart Shopping
                  </h3>
                  <p className={`mt-1 text-xs leading-5 ${dark ? "text-[#c5b4aa]" : "text-[#8b7b72]"}`}>
                    Shop within your budget.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE SLIDER */}
          <div className="relative px-4 pb-14 sm:px-8 lg:px-8 lg:py-8">
            <div className="absolute right-8 top-4 h-64 w-64 rounded-full bg-[#9c4526]/15 blur-3xl" />

            <div className="relative">
              <div className="relative h-[320px] overflow-hidden rounded-[24px] shadow-2xl shadow-[#30231e]/20 sm:h-[440px] lg:h-[530px]">
                {slides.map((slide, index) => (
                  <div
                    key={slide.image}
                    className={`absolute inset-0 transition-all duration-1000 ${
                      activeSlide === index
                        ? "z-10 scale-100 opacity-100"
                        : "z-0 scale-105 opacity-0"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#211a17]/95 via-[#211a17]/25 to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-10">
                      <span className="inline-flex rounded-full border border-white/30 bg-white/15 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-white backdrop-blur-lg">
                        {slide.tag}
                      </span>

                      <h2 className="mt-5 max-w-md text-2xl font-extrabold leading-tight sm:text-4xl">
                        {slide.title}
                      </h2>

                      <p className="mt-3 max-w-sm text-sm leading-7 text-white/85">
                        {slide.subtitle}
                      </p>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/30 text-2xl text-white backdrop-blur-lg transition hover:bg-[#9c4526]"
                >
                  ‹
                </button>

                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/30 text-2xl text-white backdrop-blur-lg transition hover:bg-[#9c4526]"
                >
                  ›
                </button>
              </div>

              {/* FLOATING CARD */}
              <div
                className={`absolute -bottom-5 left-4 z-20 flex items-center gap-3 rounded-2xl border p-4 shadow-xl sm:left-8 ${
                  dark
                    ? "border-white/10 bg-[#30231e]"
                    : "border-[#ead6cc] bg-white"
                }`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#9c4526] to-[#78351e] text-xl text-white shadow-md">
                  ✦
                </div>
                <div>
                  <p className={`text-sm font-bold ${dark ? "text-white" : "text-[#30231e]"}`}>
                    Shop Smarter
                  </p>
                  <p className={`mt-1 text-xs ${dark ? "text-[#c5b4aa]" : "text-[#8b7b72]"}`}>
                    Give products a second life.
                  </p>
                </div>
              </div>

              {/* SLIDER DOTS */}
              <div className="absolute -bottom-12 right-5 z-20 flex items-center gap-2 sm:right-8">
                {slides.map((slide, index) => (
                  <button
                    key={slide.image}
                    type="button"
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeSlide === index
                        ? "w-9 bg-gradient-to-r from-[#9c4526] to-[#c58f78]"
                        : "w-2 bg-gray-400/50 hover:bg-[#9c4526]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
