"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Star,
  Video,
  ShieldCheck,
  RotateCcw,
  ArrowRight,
  SlidersHorizontal,
} from "lucide-react";
import { useGavora } from "@/context/GavoraContext";
import { PROPERTY_TYPES, BUDGET_FILTERS } from "@/data/mockData";
import { formatINR } from "@/utils/formatters";
import SafeImage from "@/components/SafeImage";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function PropertyListings() {
  const {
    approvedProperties,
    searchFilters,
    updateSearchFilters,
    resetFilters,
    openPropertyModal,
  } = useGavora();

  const filteredProperties = useMemo(() => {
    return approvedProperties.filter((prop) => {
      if (
        searchFilters.destination &&
        searchFilters.destination !== "All Uttarakhand" &&
        prop.location.toLowerCase() !== searchFilters.destination.toLowerCase()
      ) {
        return false;
      }

      if (
        searchFilters.type &&
        searchFilters.type !== "All" &&
        prop.type !== searchFilters.type
      ) {
        return false;
      }

      if (searchFilters.budget === "under_6000" && prop.price >= 6000) {
        return false;
      }
      if (
        searchFilters.budget === "6000_12000" &&
        (prop.price < 6000 || prop.price > 12000)
      ) {
        return false;
      }
      if (searchFilters.budget === "12000_plus" && prop.price <= 12000) {
        return false;
      }

      if (searchFilters.verifiedVideoOnly && !prop.verifiedVideo) {
        return false;
      }

      return true;
    });
  }, [approvedProperties, searchFilters]);

  const hasActiveFilters =
    searchFilters.destination !== "All Uttarakhand" ||
    searchFilters.type !== "All" ||
    searchFilters.budget !== "all" ||
    searchFilters.verifiedVideoOnly;

  return (
    <section id="stays" className="bg-white py-20 sm:py-24 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#C9972B]">
              Curated Collection
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold text-[#071A3A] mt-1.5">
              Stays &amp; Mountain Dining
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Displaying{" "}
              <span className="font-semibold text-[#071A3A]">
                {filteredProperties.length}
              </span>{" "}
              verified{" "}
              {filteredProperties.length === 1 ? "sanctuary" : "sanctuaries"}
              {searchFilters.destination !== "All Uttarakhand"
                ? ` in ${searchFilters.destination}`
                : " across Uttarakhand"}
              . Live rates synced with partners.
            </p>
          </div>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="self-start md:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#071A3A]/15 bg-[#FAF6EE] text-xs font-semibold text-[#071A3A] hover:border-[#C9972B] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#C9972B]" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Floating Pill Filter Bar */}
        <div className="mt-8 rounded-2xl bg-[#FAF6EE] border border-[#071A3A]/10 p-3 sm:p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          {/* Category Pills with Framer Motion layoutId */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 xl:pb-0">
            {PROPERTY_TYPES.map((type) => {
              const active = searchFilters.type === type;
              return (
                <button
                  key={type}
                  onClick={() => updateSearchFilters({ type })}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? "text-[#071A3A]"
                      : "text-slate-600 hover:text-[#071A3A]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="collection-category-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#C9972B] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{type}</span>
                </button>
              );
            })}
          </div>

          {/* Right Filters: Budget + Verified Video Only */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 bg-white p-1 rounded-full border border-[#071A3A]/10 overflow-x-auto no-scrollbar">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C9972B] ml-2.5 hidden sm:inline shrink-0" />
              {BUDGET_FILTERS.map((b) => {
                const active = searchFilters.budget === b.id;
                return (
                  <button
                    key={b.id}
                    onClick={() => updateSearchFilters({ budget: b.id })}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? "bg-[#071A3A] text-[#F5E8C2]"
                        : "text-slate-600 hover:text-[#071A3A]"
                    }`}
                  >
                    {b.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={searchFilters.verifiedVideoOnly}
              onClick={() =>
                updateSearchFilters({
                  verifiedVideoOnly: !searchFilters.verifiedVideoOnly,
                })
              }
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold transition-all cursor-pointer ${
                searchFilters.verifiedVideoOnly
                  ? "bg-[#071A3A] border-[#C9972B] text-[#F5E8C2]"
                  : "bg-white border-[#071A3A]/10 text-[#071A3A] hover:border-[#C9972B]/60"
              }`}
            >
              <Video className="w-3.5 h-3.5 text-[#C9972B]" />
              <span>Verified Video Only</span>
              <span
                className={`w-7 h-4 rounded-full p-0.5 transition-colors flex items-center ${
                  searchFilters.verifiedVideoOnly
                    ? "bg-[#C9972B] justify-end"
                    : "bg-slate-200 justify-start"
                }`}
              >
                <span className="w-3 h-3 rounded-full bg-white shadow-xs" />
              </span>
            </button>
          </div>
        </div>

        {/* 3-Column Property Grid */}
        {filteredProperties.length === 0 ? (
          <div className="mt-10 rounded-3xl bg-[#FAF6EE] border border-[#071A3A]/10 p-12 text-center">
            <p className="font-serif-luxury text-2xl text-[#071A3A] font-semibold">
              No sanctuaries match these exact filters
            </p>
            <p className="text-sm text-slate-600 mt-1.5">
              Reset filters to explore all curated Uttarakhand stays and fine
              dining tables.
            </p>
            <button
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#071A3A] text-[#F5E8C2] text-xs font-semibold hover:bg-[#0F2B5B] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#C9972B]" />
              <span>View Entire Collection</span>
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProperties.map((property, idx) => {
              const availableRooms = property.rooms.filter(
                (r) => r.isAvailable && r.availableCount > 0
              );
              const isSoldOut = availableRooms.length === 0;
              const lowestPrice =
                availableRooms.length > 0
                  ? Math.min(...availableRooms.map((r) => r.price))
                  : property.price;

              return (
                <motion.article
                  key={property.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: Math.min(idx * 0.05, 0.25),
                    ease: LUXURY_EASE,
                  }}
                  onClick={() => openPropertyModal(property.id, "photos")}
                  className="group rounded-2xl bg-white border border-[#071A3A]/8 hover:shadow-2xl hover:border-[#C9972B]/40 transition-all duration-500 overflow-hidden flex flex-col cursor-pointer"
                >
                  {/* 4:3 Image Container */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    <SafeImage
                      src={property.image}
                      alt={property.name}
                      className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${
                        isSoldOut ? "grayscale-[50%] opacity-80" : ""
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041026]/70 via-transparent to-black/25" />

                    {/* Top-left Verified Video Gold Play Badge */}
                    <div className="absolute top-3.5 left-3.5">
                      {property.verifiedVideo ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#071A3A]/75 backdrop-blur-md border border-[#C9972B]/60 text-[#F5E8C2] text-[11px] font-semibold">
                          <Video className="w-3 h-3 text-[#C9972B]" />
                          <span>Verified Video</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md text-[#071A3A] text-[11px] font-semibold">
                          <ShieldCheck className="w-3 h-3 text-[#C9972B]" />
                          <span>Photo Audited</span>
                        </span>
                      )}
                    </div>

                    {/* Top-right Star Rating Pill */}
                    <div className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#041026]/70 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                      <Star className="w-3 h-3 fill-[#C9972B] text-[#C9972B]" />
                      <span>{property.rating.toFixed(1)}</span>
                    </div>

                    {/* Bottom-right Destination Tag + Sold Out Indicator */}
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      {isSoldOut ? (
                        <span className="px-2.5 py-1 rounded-full bg-rose-600/95 text-white text-[10px] font-bold uppercase tracking-wider">
                          Sold Out
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/15 text-[10px] font-semibold uppercase tracking-wider text-white">
                          {property.type}
                        </span>
                      )}

                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#041026]/75 backdrop-blur-md border border-white/15 text-[11px] font-medium text-[#F5E8C2]">
                        <MapPin className="w-3 h-3 text-[#C9972B]" />
                        <span>{property.location}</span>
                      </span>
                    </div>
                  </div>

                  {/* Clean Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif-luxury text-2xl font-semibold text-[#071A3A] group-hover:text-[#C9972B] transition-colors leading-tight">
                        {property.name}
                      </h3>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3 text-[#C9972B]" />
                        <span>{property.subLocation}</span>
                      </p>

                      {/* 3 Key Amenities */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {property.amenities.slice(0, 3).map((amenity) => (
                          <span
                            key={amenity}
                            className="px-2.5 py-1 rounded-full bg-[#FAF6EE] border border-[#071A3A]/8 text-[11px] font-medium text-[#071A3A]"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Price & Explore Row */}
                    <div className="mt-6 pt-4 border-t border-[#071A3A]/8 flex items-end justify-between gap-2">
                      <div>
                        <div className="flex items-baseline gap-1">
                          <span className="text-lg sm:text-xl font-bold text-[#071A3A]">
                            {formatINR(lowestPrice)}
                          </span>
                          <span className="text-xs text-slate-500">
                            {property.type === "Fine Dining"
                              ? "/ table"
                              : "/ night"}
                          </span>
                        </div>
                        <p className="text-[11px] text-emerald-700 font-medium">
                          + taxes shown upfront · ₹0 fee
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#071A3A] group-hover:text-[#C9972B] transition-colors">
                        <span>Explore</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
