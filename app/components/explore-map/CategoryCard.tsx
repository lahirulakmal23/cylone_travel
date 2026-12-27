"use client";

import Image from "next/image";

interface CategoryCardProps {
  label: string;
  thumbnail: string;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
  imageOnLeft?: boolean;
}

export default function CategoryCard({ label, thumbnail, isActive, onHover, onLeave, imageOnLeft = false }: CategoryCardProps) {
  return (
    <button
      type="button"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onFocus={onHover}
      onBlur={onLeave}
      onClick={onHover}
      className="group relative my-4 flex min-h-24 w-full items-center text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007A78] sm:min-h-28"
    >
      <span aria-hidden="true" className={`absolute inset-y-0 transition-colors duration-200 ${imageOnLeft ? "left-6 right-0 rounded-br-[32px]" : "left-0 right-6 rounded-bl-[32px]"} ${isActive ? "bg-teal-50" : "bg-[#f2f2f2] group-hover:bg-teal-50"}`} />
      <span className={`relative py-5 font-[family-name:var(--font-playfair)] text-lg leading-snug text-black sm:text-xl ${imageOnLeft ? "pl-32 pr-5 sm:pl-36" : "pl-5 pr-32 sm:pr-36"}`}>
        {label}
      </span>
      <span className={`absolute top-1/2 h-28 w-28 -translate-y-1/2 rounded-full border border-dashed border-pink-500 bg-white p-2 sm:h-32 sm:w-32 ${imageOnLeft ? "left-0" : "right-0"}`}>
        <span className="relative block h-full w-full overflow-hidden rounded-full">
          <Image src={thumbnail} alt="" fill sizes="128px" className="object-cover transition-transform duration-300 group-hover:scale-105" />
        </span>
      </span>
    </button>
  );
}