export interface MapPlace {
  name: string;
  /** Position on the map image, as a percentage of width/height (0-100) */
  top: number;
  left: number;
}

export interface ExploreCategory {
  id: string;
  label: string;
  /** Small circular thumbnail image for the category card */
  thumbnail: string;
  /** Places highlighted on the map when this category is active */
  places: MapPlace[];
}

export const exploreCategories: ExploreCategory[] = [
  {
    id: "beaches",
    label: "Popular Beaches",
    thumbnail: "/images/beaches.jpeg",
    places: [
      { name: "Mirissa", top: 88, left: 40},
      { name: "Unawatuna", top: 88, left: 28 },
      { name: "Arugam Bay", top: 68, left: 74 },
      { name: "Nilaveli", top: 35, left: 58 },
    ],
  },
  {
    id: "wildlife",
    label: "Wildlife & Nature",
    thumbnail: "/images/wildlife.jpg",
    places: [
      { name: "Yala ", top: 80, left: 50},
      { name: "sinharaja", top: 78, left: 30 },
      { name: "Wilpattu", top: 35, left: 25 },
      { name: "Minneriya", top: 44, left: 50 },
    ],
  },
  {
    id: "adventure",
    label: "Adventure",
    thumbnail: "/images/kandy.jpg",
    places: [
      { name: "Ella", top: 66, left: 58 },
      { name: "Kitulgala", top: 55, left: 42 },
      { name: "Adam's Peak", top: 58, left: 38 },
      { name: "Knuckles Range", top: 38, left: 55 },
    ],
  },
  {
    id: "history",
    label: "History & Culture",
    thumbnail: "/images/anuradhapura.jpg",
    places: [
      { name: "Sigiriya", top: 48, left: 40},
      { name: "Anuradhapura", top: 38, left: 32 },
      { name: "Polonnaruwa", top: 44, left: 48 },
      { name: "Kandy", top: 60, left: 40 },
       { name: "Jaffna", top: 10, left: 22},
    ],
  },
  {
    id: "lesser-travelled",
    label: "Lesser Travelled",
    thumbnail: "/images/sigiriya.jpg",
    places: [
      { name: "Maduru Oya", top: 42, left: 62 },
      { name: "Ranamure", top: 52, left: 50 },
      { name: "Gammaduwa", top: 70, left: 46 },
      { name: "Ratnapura", top: 78, left: 40 },
    ],
  },
  {
    id: "gastronomy",
    label: "Gastronomy",
    thumbnail: "/images/adventure.jpg",
    places: [
     
      { name: "Galle", top: 85, left: 35 },
      { name: "Negombo", top: 48, left: 30 },
      { name: "Colombo", top: 70, left: 20 },
    ],
  },
];