"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";


const Navbar = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = "border-b-2 border-transparent py-3 transition-colors duration-200 hover:text-[#FF9800]";
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled ? "bg-[#e8e9df]/80 text-[#202020] backdrop-blur-md shadow-sm" : "bg-transparent text-white"}`}
    >

      <div className="mx-auto max-w-[1800px] px-6 lg:px-12">

        <nav className="flex items-center justify-between gap-6 h-24">

          {/* LEFT SIDE - LOGO */}
          <div className="flex items-center">
            <Link
              href="/"
              className={`text-3xl font-bold tracking-wide font-[family-name:var(--font-playfair)] ${scrolled ? "text-[#007A78]" : "text-white"}`}
            >
              Travel Sri Lanka
            </Link>
          </div>

          {/* CENTER - NAV LINKS */}
          <ul className="hidden lg:flex items-center gap-6 xl:gap-10 font-semibold text-lg">

            {/* Home */}
            <li>
              <Link
                href="/"
                className={`${linkClass} ${pathname === "/" ? "border-[#FF9800] text-[#FF9800]" : ""}`}
              >
                Home
              </Link>
            </li>

            {/* Destinations Dropdown */}
            <li className="relative group">
              <button className={`flex items-center gap-1 ${linkClass}`}>
                Destinations
                <ChevronDown size={16} />
              </button>

              {/* Dropdown */}
              <div className="absolute top-10 left-0 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 bg-white/95 text-[#1A2B49] backdrop-blur-md shadow-lg rounded-lg w-52 py-3 border border-white/40">

                <Link
                  href="/destination"
                  className="block px-5 py-2 hover:bg-gray-50 hover:text-[#007A78]"
                >
                  Beaches
                </Link>

                <Link
                  href="destination"
                  className="block px-5 py-2 hover:bg-gray-50 hover:text-[#007A78]"
                >
                  Mountains
                </Link>

                <Link
                  href="destination"
                  className="block px-5 py-2 hover:bg-gray-50 hover:text-[#007A78]"
                >
                  Wildlife
                </Link>

                <Link
                  href="destination"
                  className="block px-5 py-2 hover:bg-gray-50 hover:text-[#007A78]"
                >
                  Cultural Sites
                </Link>
              </div>
            </li>

            {/* Tours */}
            <li>
              <Link
                href="/tours"
                className={`${linkClass} ${pathname === "/tours" ? "border-[#FF9800] text-[#FF9800]" : ""}`}
              >
                Tours
              </Link>
            </li>

            {/* Gallery */}
            <li>
              <Link
                href="/gallery"
                className={`${linkClass} ${pathname === "/gallery" ? "border-[#FF9800] text-[#FF9800]" : ""}`}
              >
                Gallery
              </Link>
            </li>

            {/* Blog */}
            <li>
              <Link
                href="/blog"
                className={`${linkClass} ${pathname === "/blog" ? "border-[#FF9800] text-[#FF9800]" : ""}`}
              >
                Blog
              </Link>
            </li>

            {/* Contact */}
            <li>
              <Link
                href="/contact"
                className={`${linkClass} ${pathname === "/contact" ? "border-[#FF9800] text-[#FF9800]" : ""}`}
              >
                Contact
              </Link>
            </li>
          </ul>

          {/* Trip planning call to action */}
          <Link
            href="/trip-plan"
            className="hidden lg:inline-flex shrink-0 items-center gap-4 rounded-full border border-transparent bg-[#007A78] px-5 py-2 text-lg font-semibold text-white transition-colors hover:bg-[#006b70]"
          >
            Plan My Trip
            <ArrowRight size={20} />
          </Link>
          {/* MOBILE MENU BUTTON */}
          <button className="lg:hidden">
            <Menu size={28} />
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
