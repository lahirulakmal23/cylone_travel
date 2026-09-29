"use client";

import { useState } from "react";
import SriLankaMap from "../componets/explore-map/Srilankamap";
import CategoryCard from "../componets/explore-map/Categorycard ";
import { exploreCategories } from "../componets/explore-map/data";
import mapImage from "../../public/images/map.jpg";
import { motion } from "framer-motion";
import { Map, Sparkles } from "lucide-react";

const MAP_IMAGE = mapImage.src;

export default function ExploreSection() {
  const [activeId, setActiveId] = useState<string | null>(null);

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

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_1.5fr_1fr]">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-around gap-6 sm:gap-8"
        >
          {leftCategories.map((cat) => (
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
              imageOnLeft
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}