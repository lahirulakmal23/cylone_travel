"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Send, Phone, Mail, MapPin } from "lucide-react";

const Footer = ({ flush = false }: { flush?: boolean }) => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
    setEmail("");
    setTimeout(() => setIsSubscribed(false), 4000);
  };

  const socialLinks = [
    {
      label: "Facebook",
      href: "#",
      icon: (
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      ),
    },
    {
      label: "Twitter",
      href: "#",
      icon: (
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
      ),
    },
    {
      label: "Instagram",
      href: "#",
      icon: (
        <>
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <circle cx="12" cy="12" r="3" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </>
      ),
    },
    {
      label: "YouTube",
      href: "#",
      icon: (
        <>
          <rect x="2" y="4" width="20" height="16" rx="3" ry="3" />
          <polygon points="10,8 16,12 10,16" fill="currentColor" stroke="none" />
        </>
      ),
    },
  ];

  const quickLinks = [
    { name: "About Us", href: "/#about" },
    { name: "Top Destinations", href: "/destination" },
    { name: "Tours & Itineraries", href: "/tours" },
    { name: "Trip Planner", href: "/trip-plan" },
    { name: "Travel Blog", href: "/blog" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <footer className={`relative isolate overflow-hidden bg-[#0b141d] text-white border-t border-white/10 ${flush ? "" : "mt-12"}`}>
      <Image
        src="/images/WELCOME TO SRI LANKA.png"
        alt=""
        width={1875}
        height={625}
        sizes="100vw"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-auto w-full select-none opacity-10 invert"
      />
      {/* Main Footer Grid */}
      <div className="lg:mx-12 px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 max-w-7xl mx-auto">
        {/* Brand Column */}
        <div className="flex flex-col gap-5">
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-white font-[family-name:var(--font-playfair)]">
            <span className="text-orange-500">✦</span>
            <span>Travel Sri Lanka</span>
          </Link>
          <p className="text-sm text-gray-400 leading-relaxed font-light">
            Discover the beauty of Sri Lanka with our expertly curated private tours, authentic heritage journeys, and personalized adventures across the Pearl of the Indian Ocean.
          </p>
          {/* Social Icons with Spring animations */}
          <div className="flex gap-3 mt-2">
            {socialLinks.map(({ label, href, icon }) => (
              <motion.div
                key={label}
                whileHover={{ y: -4, scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
              >
                <Link
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:border-orange-400 hover:bg-orange-500/20 transition-colors duration-200"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    viewBox="0 0 24 24"
                  >
                    {icon}
                  </svg>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-base font-bold text-white mb-6 font-[family-name:var(--font-playfair)] tracking-wide">
            Explore Links
          </h3>
          <ul className="flex flex-col gap-3">
            {quickLinks.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="group inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-amber-300 transition-all duration-200"
                >
                  <span className="text-xs text-orange-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
                    ›
                  </span>
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support & Policies */}
        <div>
          <h3 className="text-base font-bold text-white mb-6 font-[family-name:var(--font-playfair)] tracking-wide">
            Support & Info
          </h3>
          <ul className="flex flex-col gap-3">
            {["Travel FAQ", "Help & Guidance", "Terms & Conditions", "Privacy Policy", "Cancellation Policy"].map(
              (item) => (
                <li key={item}>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-amber-300 transition-all duration-200"
                  >
                    <span className="text-xs text-orange-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
                      ›
                    </span>
                    <span>{item}</span>
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-base font-bold text-white mb-4 font-[family-name:var(--font-playfair)] tracking-wide">
            Travel Newsletter
          </h3>
          <p className="text-sm text-gray-400 mb-4 leading-relaxed font-light">
            Subscribe for secret destination spotlights, seasonal discounts, and curated itineraries.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 transition-all duration-200"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FF6F43] to-orange-500 text-white text-sm font-bold tracking-wide shadow-lg shadow-orange-500/20 hover:from-orange-600 hover:to-orange-500 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Send size={15} />
              <span>Subscribe Now</span>
            </motion.button>
            {isSubscribed && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs font-semibold text-emerald-400 mt-1"
              >
                ✓ You&apos;re subscribed! Welcome aboard.
              </motion.p>
            )}
          </form>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/10 mx-6 lg:mx-12" />

      {/* Contact Bar */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-gray-400">
        <a
          href="tel:+94112345678"
          className="flex items-center gap-2 hover:text-amber-300 transition-colors duration-200"
        >
          <Phone size={14} className="text-teal-400" />
          <span>+94 11 234 5678</span>
        </a>

        <a
          href="mailto:info@travelsrilanka.com"
          className="flex items-center gap-2 hover:text-amber-300 transition-colors duration-200"
        >
          <Mail size={14} className="text-teal-400" />
          <span>info@travelsrilanka.com</span>
        </a>

        <span className="flex items-center gap-2">
          <MapPin size={14} className="text-teal-400" />
          <span>123 Galle Road, Colombo 03, Sri Lanka</span>
        </span>
      </div>

      {/* Copyright */}
      <div className="py-4 bg-[#070e14] text-center text-xs text-gray-500">
        © 2026 Travel Sri Lanka. All rights reserved. Crafting remarkable travel moments.
      </div>
    </footer>
  );
};

export default Footer;
