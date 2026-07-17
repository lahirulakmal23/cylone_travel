"use client";

import Image from "next/image";
import type { MapPlace } from "../../componets/explore-map/data";

interface SriLankaMapProps {
  /** Path to the static map illustration — this image never changes */
  mapImage: string;
  /** Places to show as pins for the currently active category (empty = no pins) */
  activePlaces: MapPlace[];
}

export default function SriLankaMap({ mapImage, activePlaces }: SriLankaMapProps) {
  return (
    <div className="relative mx-auto aspect-[2/3] w-full max-w-lg">
      {/* Static map image — this never changes, only the pins on top of it do */}
      <Image
        src={mapImage}
        alt="Map of Sri Lanka"
        fill
        className="object-contain"
        priority
      />

      {/* Pins layer */}
      {activePlaces.map((place) => (
        <div
          key={place.name}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 transition-all duration-300 ease-out"
          style={{ top: `${place.top}%`, left: `${place.left}%` }}
        >
          <span className="whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-xs font-medium text-gray-700 shadow-md">
            {place.name}
          </span>
          <span className="relative flex h-3 w-3 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink-500 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-pink-500 ring-2 ring-white" />
          </span>
        </div>
      ))}
    </div>
  );
}