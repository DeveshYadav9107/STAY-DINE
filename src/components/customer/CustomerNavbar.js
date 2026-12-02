"use client";

import React, { useState } from "react";
import { Compass, CalendarCheck, PlusCircle, Menu, X } from "lucide-react";
import { useGavora } from "@/context/GavoraContext";

export default function CustomerNavbar() {
  const {
    customerBookings,
    setIsBookingsDrawerOpen,
    setActiveRole,
    setIsAddPropertyOpen,
    updateSearchFilters,
  } = useGavora();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeBookingsCount = customerBookings.length;

  const scrollToSection = (id, filterType = null) => {
    if (filterType) {
      updateSearchFilters({ type: filterType });
    }
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleListProperty = () => {
    setMobileMenuOpen(false);
    setActiveRole("partner");
    setIsAddPropertyOpen(true);
  };

  return (
    <header className="sticky top-11 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 text-left group cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-[#071A3A] border border-[#C9972B]/70 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <Compass className="w-5 h-5 text-[#C9972B]" />
          </div>
          <div>
            <div className="font-serif-luxury text-lg sm:text-xl font-bold tracking-wider text-[#071A3A] leading-none">
              GAVORA
            </div>
            <div className="text-[10px] font-bold tracking-[0.22em] text-[#C9972B] uppercase mt-0.5">
              STAY &amp; DINE
            </div>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#071A3A]">
          <button
            onClick={() => scrollToSection("stays", "All")}
            className="hover:text-[#C9972B] transition-colors cursor-pointer"
          >
            Stays
          </button>
          <button
            onClick={() => scrollToSection("stays", "Restaurant")}
            className="hover:text-[#C9972B] transition-colors cursor-pointer"
          >
            Dining
          </button>
          <button
            onClick={() => scrollToSection("why-gavora")}
            className="hover:text-[#C9972B] transition-colors cursor-pointer"
          >
            Why Gavora
          </button>
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => setIsBookingsDrawerOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#071A3A]/15 bg-[#F8FAFC] hover:bg-[#F5E8C2]/50 text-sm font-semibold text-[#071A3A] transition-all cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4 text-[#C9972B]" />
            <span>My Bookings</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#071A3A] text-[#F5E8C2] text-xs font-bold">
              {activeBookingsCount}
            </span>
          </button>

          <button
            onClick={handleListProperty}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#071A3A] hover:bg-[#0F2B5B] text-white text-sm font-semibold border border-[#C9972B]/50 transition-all shadow-sm cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 text-[#C9972B]" />
            <span>List Your Property</span>
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setIsBookingsDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#071A3A]/15 bg-[#F8FAFC] text-xs font-semibold text-[#071A3A]"
          >
            <CalendarCheck className="w-3.5 h-3.5 text-[#C9972B]" />
            <span>Bookings ({activeBookingsCount})</span>
          </button>
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-lg text-[#071A3A] hover:bg-slate-100"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-3">
          <div className="flex flex-col gap-2 text-sm font-medium text-[#071A3A]">
            <button
              onClick={() => scrollToSection("stays", "All")}
              className="text-left py-2 px-3 rounded-lg hover:bg-slate-50"
            >
              Stays
            </button>
            <button
              onClick={() => scrollToSection("stays", "Restaurant")}
              className="text-left py-2 px-3 rounded-lg hover:bg-slate-50"
            >
              Dining
            </button>
            <button
              onClick={() => scrollToSection("why-gavora")}
              className="text-left py-2 px-3 rounded-lg hover:bg-slate-50"
            >
              Why Gavora
            </button>
          </div>
          <button
            onClick={handleListProperty}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#071A3A] text-white text-sm font-semibold"
          >
            <PlusCircle className="w-4 h-4 text-[#C9972B]" />
            <span>List Your Property</span>
          </button>
        </div>
      )}
    </header>
  );
}
