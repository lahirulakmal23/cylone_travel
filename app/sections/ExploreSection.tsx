"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import SriLankaMap from "../components/explore-map/SriLankaMap";
import CategoryCard from "../components/explore-map/CategoryCard";
import { exploreCategories } from "../components/explore-map/data";
import mapImage from "../../public/images/map.jpg";
import { motion } from "framer-motion";
import { Map } from "lucide-react";

const MAP_IMAGE = mapImage.src;

export default function ExploreSection() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const [mobileIndex, setMobileIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const mobileCategory = exploreCategories[mobileIndex];

  const leftCategories = exploreCategories.slice(0, 3);
  const rightCategories = exploreCategories.slice(3, 6);

  const activePlaces =
    exploreCategories.find((c) => c.id === activeId)?.places ?? [];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <div className="inline-flex items-center gap-1.5 uppercase tracking-widest text-xs sm:text-sm font-bold text-[#007A78] mb-3 bg-teal-50 px-4 py-1.5 rounded-full border border-teal-100">
          <Map size={14} className="text-orange-500" />
          <span>Interactive Regional Discovery</span>
        </div>
        <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
          Explore Sri Lanka By Region
        </h2>
        <p className="mt-3 text-sm sm:text-base text-gray-600 max-w-xl mx-auto">
          Hover over or tap each travel theme to illuminate curated landmarks and highlights across the island map.
        </p>
      </motion.div>

      <div
        className="mx-auto max-w-md lg:hidden"
        onTouchStart={(event) => { touchStartX.current = event.touches[0].clientX; }}
        onTouchEnd={(event) => {
          if (touchStartX.current === null) return;
          const distance = touchStartX.current - event.changedTouches[0].clientX;
          if (Math.abs(distance) > 40) {
            setMobileIndex((index) => (index + (distance > 0 ? 1 : -1) + exploreCategories.length) % exploreCategories.length);
          }
          touchStartX.current = null;
        }}
        onTouchCancel={() => { touchStartX.current = null; }}
      >
        <SriLankaMap mapImage={MAP_IMAGE} activePlaces={mobileCategory.places} />
        <div aria-live="polite" className="relative mt-5 flex min-h-20 items-center">
          <div aria-hidden="true" className="absolute inset-x-0 h-10 bg-[#f2f2f2]" />
          <div className="relative ml-1 h-20 w-20 shrink-0 rounded-full border border-dashed border-pink-500 bg-white p-1.5">
            <div className="relative h-full w-full overflow-hidden rounded-full">
              <Image src={mobileCategory.thumbnail} alt="" fill sizes="80px" className="object-cover" />
            </div>
          </div>
          <p className="relative px-4 font-[family-name:var(--font-playfair)] text-lg text-black">{mobileCategory.label}</p>
        </div>
        <div className="mt-6 flex justify-center" aria-label="Travel themes">
          {exploreCategories.map((category, index) => (
            <button
              key={category.id}
              type="button"
              aria-label={`Show ${category.label}`}
              aria-pressed={mobileIndex === index}
              onClick={() => setMobileIndex(index)}
              className="flex h-10 w-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#007A78]"
            >
              <span className={`h-2 w-2 rounded-full transition-colors ${mobileIndex === index ? "bg-[#a5ac35] ring-1 ring-[#a5ac35] ring-offset-4" : "bg-gray-300"}`} />
            </button>
          ))}
        </div>
      </div>

      <div className="hidden items-center gap-8 lg:grid lg:grid-cols-[1fr_1.5fr_1fr]">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-around gap-6 sm:gap-8"
        >
          {leftCategories.map((cat) => (
            <CategoryCard imageOnLeft
              key={cat.id}
              label={cat.label}
              thumbnail={cat.thumbnail}
              isActive={activeId === cat.id}
              onHover={() => setActiveId(cat.id)}
              onLeave={() => setActiveId(null)}
            />
          ))}
        </motion.div>

        {/* Center map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <SriLankaMap mapImage={MAP_IMAGE} activePlaces={activePlaces} />
        </motion.div>

        {/* Right column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-around gap-6 sm:gap-8"
        >
          {rightCategories.map((cat) => (
            <CategoryCard
              key={cat.id}
              label={cat.label}
              thumbnail={cat.thumbnail}
              isActive={activeId === cat.id}
              onHover={() => setActiveId(cat.id)}
              onLeave={() => setActiveId(null)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
