"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "../data/testimonials";

const AVATAR_COLORS = ["bg-[#007A78]", "bg-[#5BA829]", "bg-[#FF6F43]", "bg-[#1A2B49]"];

// "James Wilson" -> "JW"
function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// "James Wilson" -> "James W"
function getShortName(name: string) {
  const [first, ...rest] = name.split(" ");
  return rest.length ? `${first} ${rest[rest.length - 1][0]}` : first;
}

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 768);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (!isMobile) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev + 1 >= TESTIMONIALS.length ? 0 : prev + 1
      );
    }, 4000);
    return () => clearInterval(interval);
  }, [isMobile]);

  function handleNext() {
    setCurrentIndex((prev) =>
      prev + 3 >= TESTIMONIALS.length ? 0 : prev + 3
    );
  }

  function handlePrev() {
    setCurrentIndex((prev) =>
      prev - 3 < 0 ? Math.max(TESTIMONIALS.length - 3, 0) : prev - 3
    );
  }

  const visible = TESTIMONIALS.slice(
    currentIndex,
    isMobile ? currentIndex + 1 : currentIndex + 3
  );

  return (
    <section className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="lg:mx-12">

        {/* Heading */}
        <div className="text-center">
          <p className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007b89] sm:gap-3 sm:text-sm">
            <span aria-hidden="true" className="h-px w-6 bg-[#0da9ca] sm:w-14" />
            <span aria-hidden="true" className="text-[#0da9ca]">◆</span>
            In their words
            <span aria-hidden="true" className="text-[#0da9ca]">◆</span>
            <span aria-hidden="true" className="h-px w-6 bg-[#0da9ca] sm:w-14" />
          </p>
          <h2 className="mx-auto mt-3 max-w-3xl text-4xl md:text-5xl font-bold leading-tight text-gray-900 font-[family-name:var(--font-playfair)]">
            Trusted by travellers from around the world
          </h2>
        </div>

        {/* Cards grid */}
        <div className="relative mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visible.map((item) => (
            <div
              key={item.id}
              className="flex flex-col rounded-xl border border-[#007A78]/20 bg-transparent p-9 transition duration-300 hover:border-[#007A78]/40 hover:shadow-md"
            >
              {/* Stars */}
              <div className="flex gap-1 text-lg text-[#F7941D]" aria-label="5 out of 5 stars">
                {"★★★★★"}
              </div>

              {/* Review text */}
              <p className="mt-5 flex-1 text-lg leading-8 text-gray-700">{item.text}</p>

              {/* Reviewer */}
              <div className="mt-8 flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${AVATAR_COLORS[(item.id - 1) % AVATAR_COLORS.length]}`}
                >
                  {getInitials(item.name)}
                </div>
                <p className="text-lg font-semibold text-[#007A78]">
                  {getShortName(item.name)}, {item.country}
                </p>
              </div>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous testimonials"
          className="absolute left-0 top-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#c6e6e5] bg-white text-[#007A78] shadow-lg transition-colors hover:bg-[#007A78] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007A78] md:flex"
        >
          <ArrowLeft size={20} />
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next testimonials"
          className="absolute right-0 top-1/2 z-10 hidden h-12 w-12 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#c6e6e5] bg-white text-[#007A78] shadow-lg transition-colors hover:bg-[#007A78] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007A78] md:flex"
        >
          <ArrowRight size={20} />
        </button>
        </div>

        {/* Mobile dot indicators */}
        <div className="flex md:hidden items-center justify-center mt-6 space-x-2">
          {TESTIMONIALS.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to testimonial ${index + 1}`}
              className={`w-3 h-3 rounded-full transition-all ${index === currentIndex ? "bg-[#007A78]" : "bg-gray-300"
                }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
