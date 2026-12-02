"use client";

import React from "react";
import { Compass, ShieldCheck, MapPin } from "lucide-react";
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
    <footer className="bg-[#071A3A] text-white border-t border-[#C9972B]/40 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-white/10 border border-[#C9972B]/60 flex items-center justify-center">
                <Compass className="w-5 h-5 text-[#C9972B]" />
              </div>
              <div>
                <div className="font-serif-luxury text-xl font-bold tracking-wider text-white">
                  GAVORA
                </div>
                <div className="text-[10px] font-bold tracking-[0.22em] text-[#C9972B] uppercase">
                  STAY &amp; DINE
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#F5E8C2] font-medium">
              &ldquo;See the real stay. Know the real price. Book with confidence.&rdquo;
            </p>
            <p className="mt-2 text-xs text-slate-300 leading-relaxed max-w-sm">
              Uttarakhand&apos;s trust-first luxury booking platform connecting discerning
              travelers with field-verified resorts, heritage villas, homestays,
              and fine dining sanctuaries.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#C9972B]">
              Explore Uttarakhand
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-300">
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
                  className="flex items-center gap-1.5 hover:text-[#F5E8C2] transition-colors text-left cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#C9972B]" />
                  <span>{dest}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#C9972B]">
              Gavora Trust Standard
            </h3>
            <div className="mt-3 space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C9972B] shrink-0" />
                <span>₹0 Hidden Platform Fees</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C9972B] shrink-0" />
                <span>Uncut Daylight Property Videos</span>
              </div>
              <button
                onClick={() => {
                  setActiveRole("partner");
                  setIsAddPropertyOpen(true);
                }}
                className="mt-2 inline-flex items-center px-4 py-2 rounded-lg bg-[#C9972B] text-[#071A3A] font-bold text-xs hover:bg-[#d8a637] transition-colors cursor-pointer"
              >
                Partner With Gavora
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span>
            © 2026 GAVORA STAY &amp; DINE Hospitality Pvt. Ltd. · Dehradun, Uttarakhand
          </span>
          <span className="text-[#F5E8C2]/80">
            Interactive Prototype · Real-time Multi-Dashboard State
          </span>
        </div>
      </div>
    </footer>
  );
}
