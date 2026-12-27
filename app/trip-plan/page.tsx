"use client";
import { useState } from "react";
import TripDetailsForm from "../components/trip-planner/TripDetailsForm";
import TripBuilder from "../components/trip-planner/TripBuilder";
import type { TripDetails, Itinerary } from "../components/trip-planner/types";
import Navbar from "../components/Navbar";
import Image from "next/image";

const EMPTY_TRIP_DETAILS: TripDetails = {
  duration: "",
  travelStyle: "",
  budget: "",
  travelDate: null,
};

export default function PlanYourTripPage() {
  const [tripDetails, setTripDetails] = useState<TripDetails>(EMPTY_TRIP_DETAILS);
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (updates: Partial<TripDetails>) => {
    setTripDetails((prev) => ({ ...prev, ...updates }));
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setItinerary(null);

    try {
      const res = await fetch("/api/plan-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tripDetails),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Failed to generate itinerary.");
        return;
      }

      setItinerary(data as Itinerary);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSeeSample = () => {
    // Static fallback sample so users can preview the format without calling the AI
    setItinerary({
      summary:
        "A 7-day sample journey through Sri Lanka's cultural triangle, hill country tea estates, and southern beaches — a taste of what a generated itinerary looks like.",
      days: [
        {
          day: 1,
          title: "Arrival in Colombo",
          location: "Colombo",
          activities: ["Airport pickup", "City orientation walk", "Welcome dinner"],
        },
        {
          day: 2,
          title: "Ancient Sigiriya",
          location: "Sigiriya",
          activities: ["Climb Sigiriya Rock Fortress", "Village tour", "Sunset at Pidurangala"],
        },
        {
          day: 3,
          title: "Kandy & Tea Country",
          location: "Kandy",
          activities: ["Temple of the Tooth", "Royal Botanical Gardens", "Train to hill country"],
        },
      ],
    });
  };

  const handleContactExpert = () => {
    // Replace with your actual contact flow (modal, mailto link, form navigation, etc.)
    window.location.href = "/contact";
  };

  return (
    <main className="min-h-screen bg-teal-50/30">

      <Navbar />
      <section className="relative h-[300px] md:h-[400px] overflow-hidden font-sans">
        <Image
          src="/images/beaches.webp"
          alt="Tours Banner"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <p className="mb-4 text-sm font-medium text-white/80">
            Home /Plan your trip
          </p>

          <h1 className="text-4xl font-bold text-white md:text-6xl font-[family-name:var(--font-playfair)]">
            Plan Your Trip
          </h1>

          <p className="mt-4 max-w-2xl text-sm text-gray-200 md:text-lg">
            Discover unforgettable destinations, cultural experiences,
            and adventures tailored for every traveler.
          </p>
        </div>
      </section>
      <div className="lg:mx-20 px-6 py-12">
        <header className="mb-10">
          <h1 className="font-serif text-4xl font-bold text-teal-700 sm:text-5xl">
            Plan Your Perfect Trip
          </h1>
          <p className="mt-3 text-lg text-gray-500">
            Customize your Sri Lankan adventure with our interactive trip
            planner.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[3fr_7fr]">
          <TripDetailsForm
            tripDetails={tripDetails}
            onChange={handleChange}
            onGenerate={handleGenerate}
            isLoading={isLoading}
          />

          <TripBuilder
            itinerary={itinerary}
            isLoading={isLoading}
            error={error}
            onSeeSample={handleSeeSample}
            onContactExpert={handleContactExpert}
          />
        </div>
      </div>
    </main>
  );
}