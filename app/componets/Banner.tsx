import React from "react";
import Image from "next/image";

function Banner() {
  return (
    <div>
      <section className="relative    h-[300px] md:h-[400px] overflow-hidden font-sans">
        <Image
          src="/images/bannernew.webp"
          alt="Tours Banner"
          fill
          priority
          sizes="50vw"
          className="object-cover "
        />

        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <h1 className="text-2xl font-bold text-white md:text-4xl font-[family-name:var(--font-playfair)]">
            Ready for Your Sri Lanka <br />
            Adventure?
          </h1>

          <p className="mt-4 max-w-2xl text-sm text-gray-200 md:text-lg">
            Discover unforgettable destinations, cultural experiences, and
            adventures tailored for every traveler.
          </p>

          <div className="mt-6 gap-4 flex">
            <a
              href="/destinations"
              className="inline-flex items-center gap-2 bg-[#FF6F43] text-white px-4 py-2 rounded-full text-sm font-medium border border-white/20 hover:bg-white hover:text-[#1A2B49] transition-all duration-300"
            >
              Popular Tours
              <span>→</span>
            </a>
            <a
              href="/destinations"
              className="inline-flex items-center gap-2 border-white/60 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium border border-white/20 hover:bg-white hover:text-[#1A2B49] transition-all duration-300"
            >
              Plan Your Trip
              <span>→</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Banner;
