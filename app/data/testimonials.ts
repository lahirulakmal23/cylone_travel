export interface Testimonial {
  id: number;
  date: string;
  text: string;
  name: string;
  role: string;
  country: string;
  img: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    date: "Jun 10, 2026",
    text: "Ceylon Travel completely transformed our Sri Lanka experience. The itinerary was perfectly planned and our guide was incredibly knowledgeable.",
    name: "James Wilson",
    role: "Traveled from United Kingdom",
    country: "United Kingdom",
    img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
  },
  {
    id: 2,
    date: "Jun 10, 2026",
    text: "From the misty hill country to the golden beaches, every detail was taken care of. An unforgettable journey through paradise.",
    name: "Emily Rodriguez",
    role: "Traveled from United States",
    country: "United States",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200",
  },
  {
    id: 3,
    date: "Jun 10, 2026",
    text: "The Sigiriya & Dambulla tour was breathtaking. Ceylon Travel made booking seamless and the experience exceeded all expectations.",
    name: "Jack Müller",
    role: "Traveled from Germany",
    country: "Germany",
    img: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
  },
  {
    id: 4,
    date: "Jul 12, 2026",
    text: "Absolutely world-class service. Our chauffeur guide was punctual, friendly, and full of fascinating stories about Sri Lankan culture.",
    name: "Sarah Williams",
    role: "Traveled from Australia",
    country: "Australia",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200",
  },
  {
    id: 5,
    date: "Jul 12, 2026",
    text: "The wildlife safari in Hiriwadunna was the highlight of our trip. Ceylon Travel curated every moment with care and professionalism.",
    name: "Michael Chen",
    role: "Traveled from Canada",
    country: "Canada",
    img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
  },
];