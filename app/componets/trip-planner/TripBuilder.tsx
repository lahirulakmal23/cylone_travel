"use client";

import type { Itinerary } from "./types";

interface TripBuilderProps {
  itinerary: Itinerary | null;
  isLoading: boolean;
  error: string | null;
  onSeeSample: () => void;
  onContactExpert: () => void;
}

export default function TripBuilder({
  itinerary,
  isLoading,
  error,
  onSeeSample,
  onContactExpert,
}: TripBuilderProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 font-serif text-2xl font-bold text-gray-900">
        Trip Builder
      </h2>

      <div className="min-h-[380px] rounded-lg bg-teal-50/60 p-8">
        {isLoading && (
          <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-teal-700 border-t-transparent" />
            <p className="text-teal-800">Building your custom itinerary…</p>
          </div>
        )}

        {!isLoading && error && (
          <div className="flex flex-col items-center gap-4 py-12 text-center">
            <p className="text-red-600">{error}</p>
          </div>
        )}

        {!isLoading && !error && !itinerary && (
          <div className="flex flex-col items-center gap-6 py-8 text-center">
            <h3 className="font-serif text-xl font-bold text-gray-900">
              Create Your Custom Itinerary
            </h3>
            <p className="max-w-md text-gray-500">
              Fill in your trip details on the left to get started with a
              recommended itinerary. Then drag and drop destinations to
              customize your perfect Sri Lanka experience.
            </p>

            <div className="flex w-full max-w-sm flex-col gap-3">
              <button
                type="button"
                onClick={onSeeSample}
                className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-gray-800 shadow-sm ring-1 ring-gray-200 transition hover:bg-gray-50"
              >
                See Sample Itinerary
              </button>
              <button
                type="button"
                onClick={onContactExpert}
                className="rounded-md bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Contact Travel Expert
              </button>
            </div>
          </div>
        )}

        {!isLoading && !error && itinerary && (
          <div className="flex flex-col gap-6 text-left">
            <p className="text-gray-700">{itinerary.summary}</p>

            <div className="flex flex-col gap-4">
              {itinerary.days.map((d) => (
                <div
                  key={d.day}
                  className="rounded-lg border border-teal-100 bg-white p-4"
                >
                  <div className="mb-1 flex items-baseline gap-2">
                    <span className="text-sm font-bold text-teal-700">
                      Day {d.day}
                    </span>
                    <span className="text-sm text-gray-400">
                      · {d.location}
                    </span>
                  </div>
                  <h4 className="mb-2 font-semibold text-gray-900">
                    {d.title}
                  </h4>
                  <ul className="list-inside list-disc space-y-1 text-sm text-gray-600">
                    {d.activities.map((a, i) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onContactExpert}
              className="self-start rounded-md bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Contact Travel Expert
            </button>
          </div>
        )}
      </div>
    </div>
  );
}