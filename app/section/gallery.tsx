"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { galleryItems } from "../data/galleryData";
import Navbar from "../componets/Navbar";

// Repeating bento pattern: two small tiles, then one large 2x2 tile, cycling.
// Combined with `grid-flow-dense`, this naturally packs into the
// "2 small + 1 large" bento layout regardless of how many items exist.
const BENTO_PATTERN = [
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-2 row-span-2",
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
];

export default function GallerySection() {
  return (
    <section className=" bg-gray-50">
      
      <div className=" mt-10  ">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="uppercase tracking-wide text-sm font-semibold text-[#007A78] py-4 ">
            A land of places like no other
          </p>

          <h2 className=" font-[family-name:var(--font-playfair)] text-2xl md:text-3xl font-semibold tracking-wide ">
            Fortresses, forests, temples, treasures
            <br />
            <span className="font-light ">Magical destinations</span>
          </h2>
        </div>

        {/* Gallery Bento Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 auto-rows-[180px] sm:auto-rows-[220px] grid-flow-dense gap-1">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden cursor-pointer ${
                BENTO_PATTERN[index % BENTO_PATTERN.length]
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Permanent gradient for text legibility, slightly deepens on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent transition-all duration-500 group-hover:from-black/90" />

              {/* Content — always visible, matching the reference layout */}
              <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">
                <h3 className="text-white text-xl sm:text-2xl font-bold font-[family-name:var(--font-playfair)]">
                  {item.title}
                </h3>

                <div className="mt-1.5 flex items-center gap-1.5 text-sm text-white/90">
                  <MapPin size={14} className="text-[#FF6F43]" />
                  <span className="font-medium">{item.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}