"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, CalendarDays, Users } from "lucide-react";

const DESTINATIONS = [
  { value: "", label: "Anywhere in Namibia" },
  { value: "swakopmund", label: "Swakopmund" },
  { value: "walvis-bay", label: "Walvis Bay" },
  { value: "sossusvlei", label: "Sossusvlei" },
  { value: "etosha", label: "Etosha" },
  { value: "damaraland", label: "Damaraland" },
  { value: "fish-river", label: "Fish River" },
  { value: "spitzkoppe", label: "Spitzkoppe" },
];

export function SearchBar({ variant = "hero" }: { variant?: "hero" | "inline" }) {
  const router = useRouter();
  const [q, setQ] = React.useState("");
  const [destination, setDestination] = React.useState("");
  const [date, setDate] = React.useState("");
  const [guests, setGuests] = React.useState("2");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (destination) params.set("destination", destination);
    if (date) params.set("date", date);
    if (guests && guests !== "1") params.set("guests", guests);
    router.push(`/experiences${params.size ? `?${params}` : ""}`);
  }

  const fieldClass =
    "flex h-12 w-full items-center gap-2.5 rounded-xl bg-surface px-4 border border-transparent transition-colors focus-within:bg-paper focus-within:border-line-strong";

  return (
    <form
      onSubmit={submit}
      role="search"
      aria-label="Search experiences"
      className={
        variant === "hero"
          ? "w-full rounded-2xl bg-paper p-2.5 shadow-e3 border border-line"
          : "w-full rounded-2xl border border-line bg-sheet p-2.5"
      }
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-[1.5fr_1.1fr_1fr_0.85fr_auto] lg:items-center">
        <label className={fieldClass}>
          <Search className="h-4 w-4 shrink-0 text-ink-500" aria-hidden="true" />
          <span className="sr-only">What are you looking for?</span>
          <input
            type="search"
            name="q"
            autoComplete="off"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Dolphins, dunes, rock art…"
            className="w-full bg-transparent text-[14px] text-ink placeholder:text-ink-500 focus:outline-none"
          />
        </label>

        <label className={fieldClass}>
          <MapPin className="h-4 w-4 shrink-0 text-ink-500" aria-hidden="true" />
          <span className="sr-only">Destination</span>
          <select
            name="destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full cursor-pointer appearance-none bg-transparent text-[14px] text-ink focus:outline-none"
          >
            {DESTINATIONS.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
        </label>

        <label className={fieldClass}>
          <CalendarDays className="h-4 w-4 shrink-0 text-ink-500" aria-hidden="true" />
          <span className="sr-only">Date</span>
          <input
            type="date"
            value={date}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => setDate(e.target.value)}
            className="w-full cursor-pointer bg-transparent text-[14px] text-ink focus:outline-none"
          />
        </label>

        <label className={fieldClass}>
          <Users className="h-4 w-4 shrink-0 text-ink-500" aria-hidden="true" />
          <span className="sr-only">Guests</span>
          <select
            name="guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="w-full cursor-pointer appearance-none bg-transparent text-[14px] text-ink focus:outline-none"
          >
            {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
              <option key={n} value={String(n)}>
                {n} {n === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </label>

        <button type="submit" className="btn btn-primary btn-lg">
          <span className="btn-pip" aria-hidden="true" />
          Search
        </button>
      </div>
    </form>
  );
}
