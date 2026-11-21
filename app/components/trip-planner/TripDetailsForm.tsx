"use client";

import Calendar from "./Calendar";
import type { TripDetails } from "./types";

interface TripDetailsFormProps {
  tripDetails: TripDetails;
  onChange: (updates: Partial<TripDetails>) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export default function TripDetailsForm({
  tripDetails,
  onChange,
  onGenerate,
  isLoading,
}: TripDetailsFormProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm ">
      <h2 className="mb-5 font-serif text-2xl font-bold text-gray-900">
        Trip Details
      </h2>

      <div className="flex flex-col gap-5">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-gray-800">
            Trip Duration
          </label>
          <select
            value={tripDetails.duration}
            onChange={(e) => onChange({ duration: e.target.value as TripDetails["duration"] })}
            className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-gray-700 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
          >
            <option value="">Select duration</option>
            <option value="3-5">3–5 days</option>
            <option value="6-8">6–8 days</option>
            <option value="9-12">9–12 days</option>
            <option value="13+">13+ days</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-gray-800">
            Travel Style
          </label>
          <select
            value={tripDetails.travelStyle}
            onChange={(e) => onChange({ travelStyle: e.target.value as TripDetails["travelStyle"] })}
            className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-gray-700 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
          >
            <option value="">Select style</option>
            <option value="relaxation">Relaxation</option>
            <option value="adventure">Adventure</option>
            <option value="cultural">Cultural</option>
            <option value="family">Family</option>
            <option value="luxury">Luxury</option>
            <option value="budget">Budget</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-gray-800">
            Budget Range (per person)
          </label>
          <select
            value={tripDetails.budget}
            onChange={(e) => onChange({ budget: e.target.value as TripDetails["budget"] })}
            className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-gray-700 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
          >
            <option value="">Select budget</option>
            <option value="budget">$ Budget</option>
            <option value="mid">$$ Mid-range</option>
            <option value="premium">$$$ Premium</option>
            <option value="luxury">$$$$ Luxury</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-gray-800">
            Travel Dates
          </label>
          <Calendar
            selectedDate={tripDetails.travelDate}
            onSelectDate={(iso) => onChange({ travelDate: iso })}
          />
        </div>

        <button
          type="button"
          onClick={onGenerate}
          disabled={isLoading || !tripDetails.duration || !tripDetails.travelStyle || !tripDetails.budget}
          className="mt-2 rounded-md bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {isLoading ? "Generating…" : "Generate My Itinerary"}
        </button>
      </div>
    </div>
  );
}