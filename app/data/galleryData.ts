export type GalleryItem = {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
};

export const galleryCategories = [
  "All",
  "Beaches",
  "Mountains",
  "Culture",
  "Wildlife",
  "Cities",
];

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Sigiriya",
    description: "The ancient Lion Rock fortress rising above the jungle.",
    category: "Culture",
    image: "/images/sigiriya.jpg",
  },
  {
    id: 2,
    title: "Ella",
    description: "Misty hills and the iconic Nine Arch Bridge.",
    category: "Mountains",
    image: "/images/nine-arch.jpg",
  },
  {
    id: 3,
    title: "Mirissa",
    description: "Relax on Sri Lanka's stunning southern coastline.",
    category: "Beaches",
    image: "/images/beaches.jpeg",
  },
  {
    id: 4,
    title: "Yala",
    description: "Witness elephants and leopards in their natural habitat.",
    category: "Wildlife",
    image: "/images/yala-national-park.jpg",
  },
  {
    id: 5,
    title: "Kandy",
    description: "The hill capital, home to the Temple of the Tooth.",
    category: "Cities",
    image: "/images/kandy.jpg",
  },
  {
    id: 6,
    title: "Nuwara Eliya",
    description: "Explore the green tea plantations of Little England.",
    category: "Mountains",
    image: "/images/nuwara-eliya-3.jpg",
  },
  {
    id: 7,
    title: "Temple of the Tooth",
    description: "A sacred cultural landmark in Kandy.",
    category: "Culture",
    image: "/images/dalada_maligiwa.webp",
  },
  {
    id: 8,
    title: "Wilpattu",
    description: "Wildlife encounters deep in Sri Lanka's largest park.",
    category: "Wildlife",
    image: "/images/wildlife.jpg",
  },
  {
    id: 9,
    title: "Anuradhapura",
    description: "Ancient stupas of the first Sri Lankan kingdom.",
    category: "Culture",
    image: "/images/anuradhapura.jpg",
  },
];
