"use client";

import Image from "next/image";
import type { MapPlace } from "../../components/explore-map/data";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin } from "lucide-react";

interface SriLankaMapProps {
  /** Path to the static map illustration — this image never changes */
  mapImage: string;
  /** Places to show as pins for the currently active category (empty = no pins) */
  activePlaces: MapPlace[];
}

export default function SriLankaMap({ mapImage, activePlaces }: SriLankaMapProps) {
  return (
    <div className="relative mx-auto aspect-[2/3] w-full max-w-lg p-2">
      {/* Static map image */}
      <Image
        src={mapImage}
        alt="Map of Sri Lanka"
        fill
        className="rounded-xl object-contain "
        priority
      />

      {/* Pins layer with AnimatePresence */}
      <AnimatePresence>
        {activePlaces.map((place) => (
          <motion.div
            key={place.name}
            initial={{ scale: 0, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 10 }}
            transition={{ type: "spring", stiffness: 350, damping: 22 }}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 z-30"
            style={{ top: `${place.top}%`, left: `${place.left}%` }}
          >
            <span className="whitespace-nowrap rounded-full bg-white/95 backdrop-blur-md px-3 py-1 text-xs font-bold text-[#1A2B49] shadow-lg border border-teal-100 flex items-center gap-1">
              <MapPin size={11} className="text-orange-500 fill-orange-500" />
              {place.name}
            </span>
            <span className="relative flex h-3.5 w-3.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-500 opacity-80" />
              <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-orange-500 ring-2 ring-white shadow-sm" />
            </span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}