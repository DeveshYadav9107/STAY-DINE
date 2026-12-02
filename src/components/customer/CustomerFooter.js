"use client";

import React from "react";
import { MapPin, ShieldCheck, ArrowUpRight } from "lucide-react";
import { useGavora } from "@/context/GavoraContext";

export default function CustomerFooter() {
  const { updateSearchFilters, setActiveRole, setIsAddPropertyOpen } =
    useGavora();

  const jumpDestination = (dest) => {
    updateSearchFilters({ destination: dest });
    const el = document.getElementById("stays");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      id="destinations-footer"
      className="relative overflow-hidden bg-[#071A3A] text-white border-t border-[#C9972B]/40"
    >
      {/* Oversized Watermark Serif */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none font-serif-luxury font-bold text-[18vw] lg:text-[210px] leading-none tracking-[0.08em] text-white/[0.03] text-center pt-6"
      >
        GAVORA
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pb-12 -mt-6 sm:-mt-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5">
            <div className="font-serif-luxury text-3xl font-semibold tracking-[0.14em] text-[#F5E8C2]">
              GAVORA
            </div>
            <div className="text-[10px] font-bold tracking-[0.34em] text-[#C9972B] uppercase mt-1">
              STAY &amp; DINE · UTTARAKHAND
            </div>
            <p className="mt-4 text-base font-serif-luxury italic text-[#F5E8C2]">
              &ldquo;See the real stay. Know the real price. Book with
              confidence.&rdquo;
            </p>
            <p className="mt-2.5 text-xs text-slate-300 leading-relaxed max-w-sm">
              A trust-first luxury booking platform connecting discerning
              travelers with field-verified resorts, heritage estates, boutique
              hotels, and fine dining across Uttarakhand.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C9972B]">
              Uttarakhand Destinations
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-300">
              {[
                "Rishikesh",
                "Mussoorie",
                "Nainital",
                "Jim Corbett",
                "Mukteshwar",
                "Dehradun",
              ].map((dest) => (
                <button
                  key={dest}
                  onClick={() => jumpDestination(dest)}
                  className="inline-flex items-center gap-1.5 hover:text-[#F5E8C2] transition-colors text-left cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#C9972B]" />
                  <span>{dest}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col justify-between">
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C9972B]">
                Hotelier Onboarding
              </h3>
              <p className="mt-3 text-xs text-slate-300 leading-relaxed">
                Own a luxury estate, boutique hotel, or culinary venue in
                Uttarakhand? Join the curated collection.
              </p>
              <button
                onClick={() => {
                  setActiveRole("partner");
                  setIsAddPropertyOpen(true);
                }}
                className="mt-4 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#C9972B] hover:bg-[#D9AA40] text-[#071A3A] text-xs font-bold transition-colors cursor-pointer"
              >
                <span>Partner With Us</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-6 flex items-center gap-2 text-[11px] text-[#F5E8C2]/80">
              <ShieldCheck className="w-4 h-4 text-[#C9972B]" />
              <span>100% Uncut Video Audited</span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
          <span>
            © 2026 GAVORA STAY &amp; DINE Hospitality Pvt. Ltd. · Dehradun,
            Uttarakhand
          </span>
          <span className="text-[#F5E8C2]/70">
            Quiet Luxury Interactive Prototype
          </span>
        </div>
      </div>
    </footer>
  );
}
