"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { TESTIMONIALS } from "../data/testimornial";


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
    }, 3000);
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
      <div className="lg:mx-12 max-w-8xl">

        {/* Heading */}
        <h2
          className="text-gray-900 font-medium text-4xl md:text-[40px] text-center md:text-left"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Loved by 10k+ Travelers
        </h2>
        <p className="text-gray-500 text-sm leading-6 mt-4 max-w-96 text-center md:text-left mx-auto md:mx-0">
          Every testimonial is a testament to the unforgettable Sri Lankan
          journeys we craft for our guests.
        </p>

        {/* Desktop prev/next arrows */}
        <div className="hidden md:flex justify-end gap-2 mt-4">
          <button
            onClick={handlePrev}
            aria-label="Previous testimonials"
            className="h-10 w-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center cursor-pointer hover:bg-teal-700 hover:border-teal-700 hover:text-white transition-all text-gray-600"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next testimonials"
            className="h-10 w-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center cursor-pointer hover:bg-teal-700 hover:border-teal-700 hover:text-white transition-all text-gray-600"
          >
            <ArrowRight size={18} />
          </button>
        </div>

        {/* Cards grid */}
        <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-8 md:px-0 mt-12 md:mt-6">
          {visible.map((item) => (
            <div
              key={item.id}
              className="bg-white hover:-translate-y-1 transition duration-300 border border-gray-200 rounded-2xl p-6 space-y-6 shadow-sm"
            >
              {/* Stars + date */}
              <div className="flex items-start justify-between">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={15}
                      className="fill-[#FF6F43] text-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-400">{item.date}</p>
              </div>

              {/* Review text */}
              <p className="text-sm leading-6 text-gray-600">{item.text}</p>

              {/* Reviewer */}
              <div className="flex items-center gap-4 mt-4">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm text-gray-900 font-medium">
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile dot indicators */}
        <div className="flex md:hidden items-center justify-center mt-6 space-x-2">
          {TESTIMONIALS.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to testimonial ${index + 1}`}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentIndex ? "bg-teal-700" : "bg-gray-300"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}