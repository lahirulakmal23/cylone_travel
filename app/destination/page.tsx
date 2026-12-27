"use client";

import Image from "next/image";
import Destinationcard from "../components/DestinationCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ToursPage() {
  return (
    <>
    <Navbar />
      <section className="relative min-h-[340px] overflow-hidden md:min-h-[400px]">
        <Image
          src="/images/slide7.jpg"
          alt="Tours Banner"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-start lg:mx-12 px-4 pb-12 pt-36 text-left sm:px-6 lg:px-8">
          <p className="mb-4 text-sm font-medium text-white/80">
            Home / Destination
          </p>

          <h1 className="text-4xl font-bold text-white md:text-6xl font-[family-name:var(--font-playfair)]">
            Destination
          </h1>

          <p className="mt-4 max-w-2xl text-sm text-gray-200 md:text-lg">
            Discover unforgettable destinations, cultural experiences,
            and adventures tailored for every traveler.
          </p>
        </div>
      </section>

      <Destinationcard />
      <Footer />
    </>
  );
}
