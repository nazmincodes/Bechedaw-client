"use client";

import { useEffect, useState } from "react";

type HeroProps = {
  dark: boolean;
};

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200",
    title: "Discover Amazing Electronics",
    subtitle: "Find quality gadgets at affordable prices.",
    tag: "TECH & GADGETS",
  },
  {
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
    title: "Style That Tells Your Story",
    subtitle: "Explore fashion finds that match your personality.",
    tag: "FASHION & LIFESTYLE",
  },
  {
    image:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1200",
    title: "Make Your Space Beautiful",
    subtitle: "Discover lovely pieces for your home.",
    tag: "HOME & LIVING",
  },
  {
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200",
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
    setActiveSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className={`relative overflow-hidden px-4 pb-14 pt-8 transition-colors duration-500 md:px-6 md:pb-20 md:pt-12 ${dark
          ? "bg-gradient-to-br from-[#10111d] via-[#19152e] to-[#21143a]"
          : "bg-gradient-to-br from-[#eee8ff] via-[#f8f5ff] to-[#e9e1ff]"
        }`}
    >

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />

      <div
        className={`relative mx-auto max-w-7xl overflow-hidden rounded-[32px] ${dark
            ? "border border-white/5 bg-[#191a30]"
            : "border border-violet-100 bg-white"
          }`}
      >
        <div className="grid items-center lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <div className="relative z-10 px-7 py-12 sm:px-12 sm:py-16 lg:px-14 lg:py-20">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2.5">
              <span className="h-2 w-2 animate-pulse rounded-full bg-violet-600" />

              <span className="text-xs font-bold tracking-widest text-violet-600">
                WELCOME TO BECHEDAW
              </span>
            </div>

            {/* Heading */}
            <h1
              className={`mt-8 text-4xl font-black leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl ${dark ? "text-white" : "text-gray-900"
                }`}
            >
              Discover More.
              <br />

              <span className="bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent">
                Spend Smarter.
              </span>
            </h1>

            {/* Description */}
            <p
              className={`mt-7 max-w-lg text-sm leading-8 sm:text-base ${dark ? "text-gray-400" : "text-gray-600"
                }`}
            >
              Explore amazing pre-owned products, discover incredible
              deals, and give quality items a second life. Buy and sell
              with confidence on Bechedaw.
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="#products"
                className="group inline-flex items-center gap-3 rounded-full bg-violet-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-violet-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-violet-700 hover:shadow-violet-600/30"
              >
                Explore Products

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="#seller"
                className={`inline-flex items-center gap-2 rounded-full border px-7 py-4 text-sm font-bold transition-all duration-300 hover:-translate-y-1 ${dark
                    ? "border-white/15 text-white hover:border-violet-500 hover:bg-violet-500/10"
                    : "border-gray-200 bg-white text-gray-800 hover:border-violet-300 hover:bg-violet-50"
                  }`}
              >
                Start Selling

                <span>↗</span>
              </a>

            </div>

            {/* Trust Points */}
            <div className="mt-12 grid grid-cols-2 gap-5 border-t border-gray-200/20 pt-8">

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-lg text-violet-600">
                  ✓
                </div>

                <div>
                  <h3 className={`text-sm font-bold ${dark ? "text-white" : "text-gray-900"}`}>
                    Quality Finds
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    Discover great products.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-lg text-violet-600">
                  ♡
                </div>

                <div>
                  <h3 className={`text-sm font-bold ${dark ? "text-white" : "text-gray-900"}`}>
                    Smart Shopping
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    Shop within your budget.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT IMAGE SLIDER */}
          <div className="relative px-5 pb-7 sm:px-8 sm:pb-8 lg:px-8 lg:py-8">

            {/* Image Background Decoration */}
            <div className="absolute right-8 top-4 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />

            <div className="relative">

              {/* Slider */}
              <div className="relative h-[340px] overflow-hidden rounded-[26px] shadow-2xl sm:h-[440px] lg:h-[530px]">

                {slides.map((slide, index) => (
                  <div
                    key={slide.image}
                    className={`absolute inset-0 transition-all duration-1000 ${activeSlide === index
                        ? "z-10 scale-100 opacity-100"
                        : "z-0 scale-105 opacity-0"
                      }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-7 text-white sm:p-10">

                      <span className="inline-flex rounded-full border border-white/30 bg-white/15 px-4 py-2 text-[10px] font-bold tracking-[0.2em] backdrop-blur-lg">
                        {slide.tag}
                      </span>

                      <h2 className="mt-5 max-w-md text-2xl font-extrabold leading-tight sm:text-4xl">
                        {slide.title}
                      </h2>

                      <p className="mt-3 max-w-sm text-sm leading-7 text-white/80">
                        {slide.subtitle}
                      </p>

                    </div>
                  </div>
                ))}

                {/* Previous Button */}
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/20 text-2xl text-white backdrop-blur-lg transition hover:bg-violet-600"
                >
                  ‹
                </button>

                {/* Next Button */}
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/20 text-2xl text-white backdrop-blur-lg transition hover:bg-violet-600"
                >
                  ›
                </button>

              </div>

              {/* Floating Information Card */}
              <div
                className={`absolute -bottom-5 left-5 z-20 flex items-center gap-3 rounded-2xl border p-4 shadow-xl sm:left-8 ${dark
                    ? "border-white/10 bg-[#25263e]"
                    : "border-gray-100 bg-white"
                  }`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600 text-xl text-white">
                  ✦
                </div>

                <div>
                  <p className={`text-sm font-bold ${dark ? "text-white" : "text-gray-900"}`}>
                    Shop Smarter
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Give products a second life.
                  </p>
                </div>
              </div>

              {/* Slider Dots */}
              <div className="absolute -bottom-12 right-5 z-20 flex items-center gap-2 sm:right-8">

                {slides.map((slide, index) => (
                  <button
                    key={slide.image}
                    type="button"
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${activeSlide === index
                        ? "w-9 bg-violet-600"
                        : "w-2 bg-gray-400/50 hover:bg-violet-400"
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