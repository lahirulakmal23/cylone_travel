export type Festival = {
  title: string;
  season: string;
  location: string;
  description: string;
  image: string;
};

// Festival dates change from year to year. Keep these labels useful until
// confirmed dates can be added from an event organizer.
export const festivals: Festival[] = [
  {
    title: "Kandy Esala Perahera",
    season: "July / August · dates vary",
    location: "Kandy",
    description:
      "A spectacular procession of dancers, drummers and illuminated elephants celebrates Sri Lanka's living cultural heritage.",
    image: "/images/perahara.webp",
  },
  {
    title: "Vesak Festival",
    season: "May · dates vary",
    location: "Across Sri Lanka",
    description:
      "Lanterns and glowing displays fill the streets as communities mark the birth, enlightenment and passing of the Buddha.",
    image: "/images/dalada_maligiwa.webp",
  },
  {
    title: "Poson Poya",
    season: "June · dates vary",
    location: "Anuradhapura & Mihintale",
    description:
      "Pilgrims gather at sacred sites to commemorate the arrival of Buddhism in Sri Lanka.",
    image: "/images/anuradhapura.jpg",
  },
  {
    title: "Sinhala & Tamil New Year",
    season: "April · annual celebration",
    location: "Across Sri Lanka",
    description:
      "Welcome the new year with family traditions, festive food and joyful games across the island.",
    image: "/images/food.jpg",
  },
  {
    title: "Duruthu Perahera",
    season: "January · dates vary",
    location: "Kelaniya",
    description:
      "Traditional dance, music and a colorful procession bring the historic Kelaniya temple to life.",
    image: "/images/kandy.jpg",
  },
];
