"use client";

import Image from "next/image";

interface CategoryCardProps {
  label: string;
  thumbnail: string;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
  /** Puts the circular image on the left instead of the right (mirrors layout for the opposite side of the map) */
  imageOnLeft?: boolean;
}

export default function CategoryCard({
  label,
  thumbnail,
  isActive,
  onHover,
  onLeave,
  imageOnLeft = false,
}: CategoryCardProps) {
  return (
    <button
      type="button"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onFocus={onHover}
      onBlur={onLeave}
      className={[
        "flex w-full items-center gap-4 rounded-full py-2 pr-2 text-left transition-colors duration-200",
        imageOnLeft ? "flex-row-reverse pl-2 pr-5" : "pl-5",
        isActive ? "bg-teal-50" : "bg-gray-100 hover:bg-gray-200",
      ].join(" ")}
    >
      <span
        className={[
          "relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-dashed transition-colors duration-200 ",
          isActive ? "border-pink-500" : "border-pink-300",
        ].join(" ")}
      >
        <Image  src={thumbnail} alt="" fill className="object-cover " />
      </span>

      <span
        className={[
          "font-serif text-base text-gray-800 sm:text-lg",
          imageOnLeft ? "text-right" : "text-left",
        ].join(" ")}
      >
        {label}
      </span>
    </button>
  );
}