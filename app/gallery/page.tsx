"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Search } from "lucide-react";
import { galleryCategories, galleryItems } from "../data/galleryData";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Column spans on a 12-col grid: first row 3 equal tiles, second row uneven widths.
const SPAN_PATTERN = [
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-3",
  "lg:col-span-5",
];

const ITEMS_PER_PAGE = 6;

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return galleryItems.filter((item) => {
      const matchCategory = activeFilter === "All" || item.category === activeFilter;
      const matchSearch =
        query === "" ||
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchCategory && matchSearch;
    });
  }, [activeFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const pagedItems = filteredItems.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  function goToPage(page: number) {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages));
  }

  return (
    <>
      <Navbar />

      {/* Hero Banner */}
      <section className="relative min-h-[340px] overflow-hidden md:min-h-[400px]">
        <Image
          src="/images/kandy.jpg"
          alt="Gallery Banner"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1d3a]/80 via-[#0b1d3a]/50 to-[#0b1d3a]/30" />

        <div className="relative z-10 flex flex-col items-start lg:mx-12 px-4 pb-12 pt-36 text-left sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-white/80 mb-4">
            <Link href="/" className="font-medium text-white hover:text-white/80 transition">
              Home
            </Link>
            <span>/</span>
            <span>Gallery</span>
          </nav>

          <h1 className="text-4xl md:text-6xl font-bold text-white font-[family-name:var(--font-playfair)]">
            Our Gallery
          </h1>

          <p className="mt-5 text-base md:text-lg text-white/90">
            Explore the beauty of Sri Lanka through our lens.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-gray-50 py-12">
        <div className="lg:mx-12 px-4 sm:px-6 lg:px-8">

          {/* Filters + Search */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">
            <div className="flex flex-wrap gap-3">
              {galleryCategories.map((filter) => (
                <button
                  key={filter}
                  onClick={() => {
                    setActiveFilter(filter);
                    setCurrentPage(1);
                  }}
                  className={`px-6 py-2.5 rounded-full border font-semibold transition-all duration-300 ${activeFilter === filter
                    ? "bg-[#007A78] text-white border-[#007A78] shadow-sm"
                    : "bg-white text-[#1A2B49] border-gray-200 hover:border-[#007A78] hover:text-[#007A78]"
                    }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search gallery..."
                className="w-full rounded-full border border-gray-200 bg-white py-3 pl-11 pr-4 text-[#1A2B49] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#007A78]"
              />
            </div>
          </div>

          {/* Gallery Grid */}
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
              {pagedItems.map((item, index) => (
                <div
                  key={item.id}
                  className={`group relative h-[260px] lg:h-[295px] overflow-hidden rounded-xl cursor-pointer ${SPAN_PATTERN[index % SPAN_PATTERN.length]}`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-all duration-500 group-hover:from-black/80" />

                  <div className="absolute bottom-0 left-0 right-0 flex items-center gap-2.5 p-5">
                    <MapPin size={18} className="text-white fill-white/20 shrink-0" />
                    <h3 className="text-white text-lg font-bold">{item.title}</h3>
                    <span className="rounded-full bg-[#5BA829] px-3 py-0.5 text-xs font-semibold text-white">
                      {item.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-20">
              No photos found. Try a different filter or search.
            </p>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-3">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white text-[#1A2B49] transition hover:border-[#007A78] hover:text-[#007A78] disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400 disabled:hover:border-gray-200"
              >
                <ChevronLeft size={18} />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => goToPage(page)}
                  aria-current={page === currentPage ? "page" : undefined}
                  className={`flex h-12 w-12 items-center justify-center rounded-full border font-semibold transition ${page === currentPage
                    ? "bg-[#007A78] border-[#007A78] text-white shadow-sm"
                    : "bg-white border-gray-200 text-[#1A2B49] hover:border-[#007A78] hover:text-[#007A78]"
                    }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Next page"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white text-[#1A2B49] transition hover:border-[#007A78] hover:text-[#007A78] disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400 disabled:hover:border-gray-200"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
