"use client";

import {
  Mountain,
  Leaf,
  Palmtree,
  Users,
  Compass,
  Camera,
  type LucideIcon,
} from "lucide-react";

interface Experience {
  icon: LucideIcon;
  title: string;
  description: string;
}

const experiences: Experience[] = [
  {
    icon: Mountain,
    title: "Adventure",
    description: "Hiking, surfing, and thrilling experiences",
  },
  {
    icon: Leaf,
    title: "Culture",
    description: "Temples, festivals, and historical sites",
  },
  {
    icon: Palmtree,
    title: "Relaxation",
    description: "Beach getaways and ayurvedic wellness",
  },
  {
    icon: Users,
    title: "Family",
    description: "Kid-friendly activities and accommodations",
  },
  {
    icon: Compass,
    title: "Off the Beaten Path",
    description: "Hidden gems and authentic experiences",
  },
  {
    icon: Camera,
    title: "Photography",
    description: "Instagram-worthy views and landscapes",
  },
];

export default function ExploreByExperience() {
  return (
    <section className="bg-teal-50/30 px-4 py-16 sm:px-6 lg:px-8 mb-10">
      <div className="lg:mx-12 max-w-8xl ">
        {/* Header */}
        <div className="mb-10 text-center sm:mb-14">
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-gray-900 sm:text-4xl">
            Explore by Experience
          </h2>
          <p className="mt-3 text-sm text-gray-500 sm:text-base">
            Discover Sri Lanka from different perspectives with our curated
            travel experiences
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-50">
                <Icon size={22} className="text-teal-600" />
              </div>

              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-gray-900">
                {title}
              </h3>
              <p className="mt-1.5 text-sm text-gray-500">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}