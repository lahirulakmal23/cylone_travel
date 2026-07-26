"use client";

import Link from "next/link";
import {BANNERS} from "../data/promotion"


export default function PromoBanners() {
  return (
    <section
      aria-label="Promotional offers"
      className="lg:mx-12 px-4 py-1 sm:px-6 lg:px-8 font-sans"
    >
      <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3">
        {BANNERS.map((banner) => (
          <div
            key={banner.id}
            className={[
              "relative overflow-hidden  min-h-[280px] flex flex-col justify-end p-8",
              banner.type === "color" ? banner.bg : "bg-teal-900",
            ].join(" ")}
          >
            {/* Background image */}
            {banner.type === "image" && banner.image && (
              <>
                <img
                  src={banner.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                {/* Overlay so text stays readable */}
                <div className="absolute inset-0 bg-black/35" />
              </>
            )}

            {/* Content */}
            <div className="relative z-10">
              <p className="text-sm font-semibold text-amber-400 mb-1">
                {banner.eyebrow}
              </p>

              <h3
                className="text-white font-bold leading-tight mb-1"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {/* First banner: big discount number style */}
                {banner.id === "deal" ? (
                  <>
                    <span className="text-6xl font-extrabold">{banner.headline}</span>
                    <span className="block text-lg font-medium mt-1 text-white/90">
                      {banner.sub}
                    </span>
                  </>
                ) : (
                  <span className="text-3xl sm:text-4xl">{banner.headline}</span>
                )}
              </h3>

              <Link
                href={banner.href}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 transition-colors hover:bg-teal-50"
              >
                {banner.cta}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}