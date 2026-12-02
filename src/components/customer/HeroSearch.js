"use client";

import React, { useState } from "react";
import {
  MapPin,
  Calendar,
  Users,
  Search,
  Minus,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { HERO_IMAGE, DESTINATIONS } from "@/data/mockData";
import { useGavora } from "@/context/GavoraContext";
import SafeImage from "@/components/SafeImage";

export default function HeroSearch() {
  const { searchFilters, updateSearchFilters } = useGavora();

  const [destination, setDestination] = useState(searchFilters.destination);
  const [checkIn, setCheckIn] = useState(searchFilters.checkIn);
  const [checkOut, setCheckOut] = useState(searchFilters.checkOut);
  const [guests, setGuests] = useState(searchFilters.guests);

  const handleSearch = (e) => {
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
    <section className="relative overflow-hidden bg-[#071A3A]">
      {/* Backdrop Image */}
      <div className="absolute inset-0">
        <SafeImage
          src={HERO_IMAGE}
          alt="Himalayan valley and luxury Uttarakhand retreat"
          className="w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071A3A]/85 via-[#071A3A]/65 to-[#071A3A]/95" />
      </div>

      {/* Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5E8C2]/15 border border-[#C9972B]/50 text-[#F5E8C2] text-xs font-semibold tracking-widest uppercase mb-5 backdrop-blur-sm">
            <ShieldCheck className="w-4 h-4 text-[#C9972B]" />
            <span>Curated Hospitality · Uttarakhand</span>
          </div>

          <h1 className="font-serif-luxury text-3xl sm:text-5xl lg:text-[54px] font-semibold text-white leading-[1.14] tracking-tight">
            Himalayan Sanctuary,{" "}
            <span className="text-[#F5E8C2] italic font-normal">
              Unedited &amp; Honest
            </span>
          </h1>

          <p className="mt-4 text-base sm:text-xl text-[#F5E8C2] font-medium tracking-wide">
            &ldquo;See the real stay. Know the real price. Book with confidence.&rdquo;
          </p>

          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Handpicked riverfront retreats, colonial villas, boutique lakefront
            hotels, and fine dining across Rishikesh, Mussoorie, Nainital &amp; beyond.
          </p>
        </div>

        {/* Floating Search Bar */}
        <form
          onSubmit={handleSearch}
          className="mt-9 max-w-5xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-[#C9972B]/30 p-3 sm:p-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
            {/* Destination */}
            <div className="lg:col-span-4 px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200/80 focus-within:border-[#C9972B] transition-colors">
              <label
                htmlFor="hero-destination"
                className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500"
              >
                <MapPin className="w-3.5 h-3.5 text-[#C9972B]" />
                <span>Destination</span>
              </label>
              <select
                id="hero-destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full mt-1 bg-transparent text-sm font-semibold text-[#071A3A] focus:outline-none cursor-pointer"
              >
                {DESTINATIONS.map((dest) => (
                  <option key={dest} value={dest}>
                    {dest}
                  </option>
                ))}
              </select>
            </div>

            {/* Check-in */}
            <div className="lg:col-span-2 px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200/80 focus-within:border-[#C9972B] transition-colors">
              <label
                htmlFor="hero-checkin"
                className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500"
              >
                <Calendar className="w-3.5 h-3.5 text-[#C9972B]" />
                <span>Check-in</span>
              </label>
              <input
                id="hero-checkin"
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full mt-1 bg-transparent text-xs sm:text-sm font-semibold text-[#071A3A] focus:outline-none"
              />
            </div>

            {/* Check-out */}
            <div className="lg:col-span-2 px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200/80 focus-within:border-[#C9972B] transition-colors">
              <label
                htmlFor="hero-checkout"
                className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500"
              >
                <Calendar className="w-3.5 h-3.5 text-[#C9972B]" />
                <span>Check-out</span>
              </label>
              <input
                id="hero-checkout"
                type="date"
                value={checkOut}
                min={checkIn}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full mt-1 bg-transparent text-xs sm:text-sm font-semibold text-[#071A3A] focus:outline-none"
              />
            </div>

            {/* Guests */}
            <div className="lg:col-span-2 px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200/80 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <Users className="w-3.5 h-3.5 text-[#C9972B]" />
                  <span>Guests</span>
                </div>
                <div className="mt-1 text-sm font-semibold text-[#071A3A]">
                  {guests} {guests === 1 ? "Guest" : "Guests"}
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  aria-label="Decrease guests"
                  className="w-6 h-6 rounded-full border border-slate-300 flex items-center justify-center text-[#071A3A] hover:bg-[#F5E8C2] transition-colors cursor-pointer"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(10, g + 1))}
                  aria-label="Increase guests"
                  className="w-6 h-6 rounded-full border border-slate-300 flex items-center justify-center text-[#071A3A] hover:bg-[#F5E8C2] transition-colors cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* CTA */}
            <div className="sm:col-span-2 lg:col-span-2">
              <button
                type="submit"
                className="w-full h-full min-h-[54px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#C9972B] hover:bg-[#b58622] text-[#071A3A] font-bold text-sm shadow-md shadow-[#C9972B]/25 transition-all cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Search Stays</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
