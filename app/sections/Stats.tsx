"use client";

import CountUp from "react-countup";
import { Star } from "lucide-react";

interface StatItem {
  id: string;
  value: number;
  decimals?: number;
  suffix: string;
  prefix: string;
  label: string;
  badge?: React.ReactNode;
}

const STATS: StatItem[] = [
  {
    id: "tours",
    value: 500,
    prefix: "+",
    suffix: "",
    label: "Attractive tours",
  },
  {
    id: "clients",
    value: 10,
    prefix: "+",
    suffix: "K",
    label: "Clients from around the world",
  },
  {
    id: "rating",
    value: 4.9,
    decimals: 1,
    prefix: "",
    suffix: "",
    label: "On Tripadvisor",
    badge: (
      <span className="flex gap-0.5 text-amber-400" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
        ))}
      </span>
    ),
  },
  {
    id: "satisfaction",
    value: 99,
    prefix: "",
    suffix: "%",
    label: "Our clients are satisfied",
  },
];

/**
 * Trust-stats row (tours offered, clients served, rating, satisfaction).
 * Numbers animate via react-countup, triggered once when scrolled into view.
 */
export default function Stats() {
  return (
    <section
      className="mx-auto px-6 py-12 sm:px-8 bg-gray-50"
      aria-label="Company statistics"
    >
      <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.id} className="flex items-center gap-3">
            <span className="text-4xl font-extralight text-gray-900 sm:text-5xl lg:px-12">
              <CountUp
                end={stat.value}
                decimals={stat.decimals ?? 0}
                duration={1.5}
                prefix={stat.prefix}
                suffix={stat.suffix}
                autoAnimate
                autoAnimateOnce
              />
            </span>
            <div className="flex flex-col">
              {stat.badge}
              <span className="text-sm text-gray-500">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}