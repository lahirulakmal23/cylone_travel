"use client";

import { useState } from "react";

interface CalendarProps {
  selectedDate: string | null; // ISO "yyyy-mm-dd"
  onSelectDate: (isoDate: string) => void;
  /** Disallow dates before today (default true) */
  disablePast?: boolean;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function toISODate(year: number, month: number, day: number): string {
  const mm = String(month + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

export default function Calendar({
  selectedDate,
  onSelectDate,
  disablePast = true,
}: CalendarProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const initial = selectedDate ? new Date(selectedDate) : today;
  const [viewYear, setViewYear] = useState(initial.getFullYear());
  const [viewMonth, setViewMonth] = useState(initial.getMonth());

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

  const goToPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const cells: {
    day: number;
    iso: string;
    inCurrentMonth: boolean;
    disabled: boolean;
  }[] = [];

  // Leading days from previous month
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    cells.push({ day, iso: "", inCurrentMonth: false, disabled: true });
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    const iso = toISODate(viewYear, viewMonth, day);
    const cellDate = new Date(viewYear, viewMonth, day);
    const disabled = disablePast && cellDate < today;
    cells.push({ day, iso, inCurrentMonth: true, disabled });
  }

  // Trailing days to complete the grid (multiples of 7)
  const remainder = cells.length % 7;
  if (remainder !== 0) {
    for (let day = 1; day <= 7 - remainder; day++) {
      cells.push({ day, iso: "", inCurrentMonth: false, disabled: true });
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={goToPrevMonth}
          aria-label="Previous month"
          className="rounded p-1 text-gray-500 hover:bg-gray-100"
        >
          ‹
        </button>
        <span className="text-sm font-semibold text-gray-800">
          {MONTH_NAMES[viewMonth]} {viewYear}
        </span>
        <button
          type="button"
          onClick={goToNextMonth}
          aria-label="Next month"
          className="rounded p-1 text-gray-500 hover:bg-gray-100"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-gray-400">
        {WEEKDAYS.map((d) => (
          <div key={d} className="py-1">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((cell, idx) => {
          const isSelected = cell.inCurrentMonth && cell.iso === selectedDate;
          return (
            <button
              key={idx}
              type="button"
              disabled={cell.disabled || !cell.inCurrentMonth}
              onClick={() => cell.inCurrentMonth && onSelectDate(cell.iso)}
              className={[
                "aspect-square rounded-md text-sm transition-colors",
                !cell.inCurrentMonth ? "text-transparent" : "",
                cell.disabled && cell.inCurrentMonth
                  ? "cursor-not-allowed text-gray-300"
                  : "cursor-pointer text-gray-700 hover:bg-orange-50",
                isSelected
                  ? "bg-orange-500 text-white hover:bg-orange-500"
                  : "",
              ].join(" ")}
            >
              {cell.inCurrentMonth ? cell.day : cell.day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
