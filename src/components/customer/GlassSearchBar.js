"use client";

import React, { useState } from "react";
import { MapPin, Calendar, Users, Search } from "lucide-react";
import { useGavora } from "@/context/GavoraContext";
import { DESTINATIONS } from "@/data/mockData";

export default function GlassSearchBar() {
  const { searchFilters, updateSearchFilters } = useGavora();

  const [destination, setDestination] = useState(searchFilters.destination);
  const [checkIn, setCheckIn] = useState(searchFilters.checkIn);
  const [checkOut, setCheckOut] = useState(searchFilters.checkOut);
  const [guests, setGuests] = useState(searchFilters.guests);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSearchFilters({
      destination,
      checkIn,
      checkOut,
      guests,
    });
    const el = document.getElementById("stays");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#071A3A]/65 backdrop-blur-2xl border border-white/15 rounded-2xl p-2.5 shadow-2xl"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 items-center divide-y sm:divide-y-0 lg:divide-x divide-white/15 gap-2 lg:gap-0">
        {/* Destination */}
        <div className="lg:col-span-4 px-3 py-1.5">
          <label
            htmlFor="glass-destination"
            className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C9972B]"
          >
            <MapPin className="w-3 h-3" />
            <span>Destination</span>
          </label>
          <select
            id="glass-destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full mt-1 bg-transparent text-xs sm:text-sm font-medium text-[#F5E8C2] focus:outline-none cursor-pointer [&>option]:bg-[#071A3A] [&>option]:text-white"
          >
            {DESTINATIONS.filter(
              (d) => d !== "Ranikhet" && d !== "Tehri"
            ).map((dest) => (
              <option key={dest} value={dest}>
                {dest}
              </option>
            ))}
          </select>
        </div>

        {/* Check-in & Check-out */}
        <div className="lg:col-span-4 px-3 py-1.5 grid grid-cols-2 gap-2">
          <div>
            <label
              htmlFor="glass-checkin"
              className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C9972B]"
            >
              <Calendar className="w-3 h-3" />
              <span>Check-in</span>
            </label>
            <input
              id="glass-checkin"
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              style={{ colorScheme: "dark" }}
              className="w-full mt-1 bg-transparent text-[11px] sm:text-xs font-medium text-white focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="glass-checkout"
              className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C9972B]"
            >
              <Calendar className="w-3 h-3" />
              <span>Check-out</span>
            </label>
            <input
              id="glass-checkout"
              type="date"
              value={checkOut}
              min={checkIn}
              onChange={(e) => setCheckOut(e.target.value)}
              style={{ colorScheme: "dark" }}
              className="w-full mt-1 bg-transparent text-[11px] sm:text-xs font-medium text-white focus:outline-none"
            />
          </div>
        </div>

        {/* Guests */}
        <div className="lg:col-span-2 px-3 py-1.5">
          <label
            htmlFor="glass-guests"
            className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C9972B]"
          >
            <Users className="w-3 h-3" />
            <span>Guests</span>
          </label>
          <select
            id="glass-guests"
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full mt-1 bg-transparent text-xs sm:text-sm font-medium text-white focus:outline-none cursor-pointer [&>option]:bg-[#071A3A] [&>option]:text-white"
          >
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
        </div>

        {/* Search CTA */}
        <div className="sm:col-span-2 lg:col-span-2 lg:pl-2.5 pt-1 sm:pt-0">
          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-[#C9972B] hover:bg-[#D9AA40] text-[#071A3A] text-xs font-bold tracking-wide inline-flex items-center justify-center gap-1.5 shadow-lg shadow-[#C9972B]/25 transition-all cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search Stays</span>
          </button>
        </div>
      </div>
    </form>
  );
}
