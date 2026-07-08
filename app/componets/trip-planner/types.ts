export type TripDuration = "3-5" | "6-8" | "9-12" | "13+";
export type TravelStyle = "relaxation" | "adventure" | "cultural" | "family" | "luxury" | "budget";
export type BudgetRange = "budget" | "mid" | "premium" | "luxury";

export interface TripDetails {
  duration: TripDuration | "";
  travelStyle: TravelStyle | "";
  budget: BudgetRange | "";
  travelDate: string | null; // ISO date string, e.g. "2026-06-07"
}

export interface ItineraryDay {
  day: number;
  title: string;
  location: string;
  activities: string[];
}

export interface Itinerary {
  summary: string;
  days: ItineraryDay[];
}