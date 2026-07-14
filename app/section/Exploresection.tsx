"use client";

import { useState } from "react";
import SriLankaMap from "../componets/explore-map/Srilankamap";
import CategoryCard from "../componets/explore-map/Categorycard ";
import { exploreCategories } from "../componets/explore-map/data";
import mapImage from "../../public/images/map.jpg";

const MAP_IMAGE = mapImage.src; // static illustrated map — never swapped

export default function ExploreSection() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const leftCategories = exploreCategories.slice(0, 3);
  const rightCategories = exploreCategories.slice(3, 6);

  const activePlaces =
    exploreCategories.find((c) => c.id === activeId)?.places ?? [];

  return (
    <section className=" mx-20 max-w-7xl  px-6 py-12">
      <div className="mb-10 text-center">
        <h2 className="font-serif text-3xl font-bold text-gray-900 sm:text-5xl">
          Explore Sri Lanka
        </h2>
        <p className="mt-2 text-gray-500">
          Hover over each category to uncover the places waiting to be explored.
        </p>
      </div>

      <div className="grid grid-cols-1 items-center  lg:grid-cols-[1fr_1.5fr_1fr]">
        {/* Left column */}
        <div className="flex flex-col justify-around gap-16">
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
        </div>

        {/* Center map */}
        <SriLankaMap  mapImage={MAP_IMAGE} activePlaces={activePlaces} />

        {/* Right column */}
        <div className="flex flex-col justify-around gap-16">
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
        </div>
      </div>
    </section>
  );
}