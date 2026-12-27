"use client";

import Image from "next/image";
import { useState } from "react";
import { destinations, filters } from "../data/destinations";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";

export default function DestinationCard() {
  const [active, setActive] = useState("all");

  const filtered = destinations.filter(
    (d) => active === "all" || d.categories.includes(active),
  );

  return (
    <section className="py-16 bg-gray-50/70">
      <div className="lg:mx-12 px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-orange-600 bg-orange-100/80 px-4 py-1.5 rounded-full mb-3 shadow-xs">
            Where To Go
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 font-[family-name:var(--font-playfair)]">
            Find Your Perfect Destination
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            From misty hill country to sun-drenched shores — explore Sri Lanka&apos;s
            most unforgettable places, filtered by what moves you.
          </p>
        </motion.div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2.5 justify-center mb-8">
          {filters.map((f) => {
            const isSelected = active === f.key;
            return (
              <button
                key={f.key}
                onClick={() => setActive(f.key)}
                className={`relative px-5 py-2 rounded-full text-sm font-semibold transition-colors duration-200 focus:outline-none ${
                  isSelected ? "text-white" : "text-gray-600 hover:text-gray-900 bg-white border border-gray-200"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="activeDestinationFilter"
                    className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full shadow-md shadow-orange-500/20"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            );
          })}
        </div>

        {/* Count */}
        <motion.p
          layout
          className="text-center text-xs font-medium text-gray-400 mb-8"
        >
          Showing {filtered.length} destination{filtered.length !== 1 ? "s" : ""}
        </motion.p>

        {/* Grid with layout animation */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((destination) => (
              <motion.div
                layout
                key={destination.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                whileHover={{ y: -5 }}
                className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 bg-gray-900"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={destination.image}
                    alt={destination.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">
                    <div className="mb-2">
                      <span className="inline-flex items-center gap-1 bg-orange-500 text-white px-3 py-0.5 rounded-full text-xs font-semibold shadow-xs">
                        <MapPin size={11} />
                        {destination.label}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white font-[family-name:var(--font-playfair)]">
                      {destination.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-200 mt-1.5 leading-relaxed line-clamp-2">
                      {destination.description}
                    </p>

                    {/* Explore Button */}
                    <Link
                      href={`/destination/${destination.slug}`}
                      className="mt-4 self-start inline-flex items-center gap-1.5 border border-white/30 text-white text-xs font-semibold px-4 py-1.5 rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300 group-hover:border-white"
                    >
                      <span>Explore Details</span>
                      <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-400 mt-12 text-sm"
          >
            No destinations found for this filter.
          </motion.p>
        )}
      </div>
    </section>
  );
}
