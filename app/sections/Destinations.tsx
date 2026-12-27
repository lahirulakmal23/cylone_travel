"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { destinations } from "../data/destinations";

const ExploreDestinations = () => {
  return (
    <section className="bg-[#f5fafb] py-16 sm:py-20">
      <div className="lg:mx-12   px-4 sm:px-6 lg:px-8  ">

        {/* HEADER */}
        <div className="mb-10 text-center md:mb-14">

          {/* Title + Subtitle */}
          <div className="text-center">
            <p className="text-[#007A78] font-semibold tracking-wide uppercase text-sm mb-3 ">
              Explore Sri Lanka
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A2B49] leading-tight font-[family-name:var(--font-playfair)]">
              Explore Top Destinations
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-600 sm:text-base font-[family-name:var(--font-inter)]">
              Discover the most beautiful places in Sri Lanka — from golden
              beaches to misty mountains and ancient wonders.
            </p>
          </div>

        </div>

        {/* Destination cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {destinations.slice(0, 4).map((destination) => (
            <Link
              key={destination.id}
              href={`/destination/${destination.slug}`}
              className="group relative block h-[380px] overflow-hidden rounded-[20px] bg-[#173b42] shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#007A78] sm:h-[400px] lg:h-[420px]"
            >
              <Image
                src={destination.image}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071c25]/85 via-[#071c25]/20 to-black/20" />

              <span className="absolute left-5 top-5 rounded-full border border-white/50 bg-white/20 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-md sm:left-6 sm:top-6">
                {destination.label}
              </span>

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-7">
                <div className="min-w-0">
                  <h3 className="font-[family-name:var(--font-playfair)] text-3xl font-bold leading-tight text-white">
                    {destination.title}
                  </h3>
                  <p className="mt-0 max-h-0 overflow-hidden text-sm leading-relaxed text-white/90 opacity-0 transition-all duration-300 group-hover:mt-3 group-hover:max-h-24 group-hover:opacity-100 group-focus-visible:mt-3 group-focus-visible:max-h-24 group-focus-visible:opacity-100">
                    {destination.description}
                  </p>
                  <span className="mt-1 block text-sm font-semibold text-[#ffad3d]">Explore</span>
                </div>
                <span className="grid h-[45px] w-[45px] shrink-0 place-items-center rounded-full border border-white/55 bg-white/15 text-white transition-colors group-hover:bg-[#e8fff1] group-hover:text-[#0b5155]" aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/destination"
            className="inline-flex items-center gap-3 rounded-full bg-[#007A78] px-7 py-3 font-semibold text-white transition-colors hover:bg-[#006965] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007A78]"
          >
            View all destinations
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ExploreDestinations;
