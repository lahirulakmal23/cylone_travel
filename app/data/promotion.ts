interface PromoBanner {
  id: string;
  type: "color" | "image";
  bg: string;
  image?: string;
  eyebrow: string;
  headline: string;
  sub: string;
  cta: string;
  href: string;
}

export const BANNERS: PromoBanner[] = [
  {
    id: "deal",
    type: "color",
    bg: "bg-teal-700",
    eyebrow: "Limited Offer",
    headline: "30% OFF",
    sub: "on all bookings this season",
    cta: "Book Now",
    href: "/tour",
  },
  {
    id: "beach",
    type: "image",
    bg: "bg-teal-900",
    image: "/images/beach.webp",
    eyebrow: "Happy Holiday",
    headline: "Let Your Curiosity Do The Booking",
    sub: "",
    cta: "Read More",
    href: "/tour",
  },
  {
    id: "adventure",
    type: "color",
    bg: "bg-teal-800",
    eyebrow: "Happy Holiday",
    headline: "Let Your Curiosity Do The Booking",
    sub: "",
    cta: "Read More",
    href: "/tour",
  },
];