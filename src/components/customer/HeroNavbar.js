"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarCheck, PlusCircle, Menu, X } from "lucide-react";
import { useGavora } from "@/context/GavoraContext";

export default function HeroNavbar({ isExploreMode }) {
  const {
    customerBookings,
    setIsBookingsDrawerOpen,
    setActiveRole,
    setIsAddPropertyOpen,
    updateSearchFilters,
  } = useGavora();

  const [mobileOpen, setMobileOpen] = useState(false);

  const navigateSection = (id, filterType = null) => {
    if (filterType) {
      updateSearchFilters({ type: filterType });
    }
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleListProperty = () => {
    setMobileOpen(false);
    setActiveRole("partner");
    setIsAddPropertyOpen(true);
  };

  return (
    <motion.header
      animate={{
        opacity: isExploreMode ? 0 : 1,
        y: isExploreMode ? -16 : 0,
      }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`relative z-30 pt-12 px-4 sm:px-8 max-w-7xl mx-auto w-full ${
        isExploreMode ? "pointer-events-none" : ""
      }`}
    >
      <div className="rounded-2xl bg-[#071A3A]/50 backdrop-blur-xl border border-white/15 px-4 sm:px-6 py-3 flex items-center justify-between gap-4 shadow-xl">
        {/* Luxury Wordmark */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-left group cursor-pointer"
        >
          <div className="font-serif-luxury text-2xl sm:text-[26px] font-semibold tracking-[0.14em] text-[#F5E8C2] leading-none group-hover:text-white transition-colors">
            GAVORA
          </div>
          <div className="text-[9px] font-semibold tracking-[0.36em] text-[#C9972B] uppercase mt-1">
            STAY &amp; DINE
          </div>
        </button>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-white/85">
          <button
            onClick={() => navigateSection("stays", "All")}
            className="hover:text-[#F5E8C2] transition-colors cursor-pointer"
          >
            Stays
          </button>
          <button
            onClick={() => navigateSection("stays", "Fine Dining")}
            className="hover:text-[#F5E8C2] transition-colors cursor-pointer"
          >
            Dining
          </button>
          <button
            onClick={() => navigateSection("verified-promise")}
            className="hover:text-[#F5E8C2] transition-colors cursor-pointer"
          >
            Verified Promise
          </button>
          <button
            onClick={() => navigateSection("destinations-footer")}
            className="hover:text-[#F5E8C2] transition-colors cursor-pointer"
          >
            Destinations
          </button>
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            onClick={() => setIsBookingsDrawerOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white transition-all cursor-pointer"
          >
            <CalendarCheck className="w-3.5 h-3.5 text-[#C9972B]" />
            <span>My Bookings</span>
            <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#C9972B] text-[#041026] text-[10px] font-bold">
              {customerBookings.length}
            </span>
          </button>

          <button
            onClick={handleListProperty}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#041026]/70 hover:bg-[#C9972B] text-[#F5E8C2] hover:text-[#071A3A] text-xs font-semibold border border-[#C9972B]/55 transition-all cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>List Property</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setIsBookingsDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-white"
          >
            <CalendarCheck className="w-3.5 h-3.5 text-[#C9972B]" />
            <span>{customerBookings.length}</span>
          </button>
          <button
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
            className="p-1.5 rounded-lg text-white hover:bg-white/10"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-2 rounded-2xl bg-[#071A3A]/95 backdrop-blur-xl border border-white/15 p-4 space-y-2 shadow-2xl"
          >
            {[
              { label: "Stays", action: () => navigateSection("stays", "All") },
              {
                label: "Dining",
                action: () => navigateSection("stays", "Fine Dining"),
              },
              {
                label: "Verified Promise",
                action: () => navigateSection("verified-promise"),
              },
              {
                label: "Destinations",
                action: () => navigateSection("destinations-footer"),
              },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                className="block w-full text-left px-3 py-2 rounded-xl text-sm text-white/90 hover:bg-white/10"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={handleListProperty}
              className="w-full mt-2 py-2.5 px-4 rounded-xl bg-[#C9972B] text-[#071A3A] text-xs font-bold"
            >
              List Property
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
