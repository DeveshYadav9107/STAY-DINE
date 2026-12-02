"use client";

import React, { useMemo } from "react";
import {
  MapPin,
  Star,
  Video,
  ShieldCheck,
  SlidersHorizontal,
  RotateCcw,
  ArrowRight,
  BedDouble,
} from "lucide-react";
import { useGavora } from "@/context/GavoraContext";
import { PROPERTY_TYPES, BUDGET_FILTERS } from "@/data/mockData";
import { formatINR } from "@/utils/formatters";
import SafeImage from "@/components/SafeImage";

export default function PropertyListings() {
  const {
    approvedProperties,
    searchFilters,
    updateSearchFilters,
    resetFilters,
    setSelectedPropertyId,
  } = useGavora();

  const filteredProperties = useMemo(() => {
    return approvedProperties.filter((prop) => {
      // Destination filter
      if (
        searchFilters.destination &&
        searchFilters.destination !== "All Uttarakhand" &&
        prop.location.toLowerCase() !== searchFilters.destination.toLowerCase()
      ) {
        return false;
      }

      // Property Type filter
      if (
        searchFilters.type &&
        searchFilters.type !== "All" &&
        prop.type !== searchFilters.type
      ) {
        return false;
      }

      // Budget filter
      if (searchFilters.budget === "under_5000" && prop.price >= 5000) {
        return false;
      }
      if (
        searchFilters.budget === "5000_10000" &&
        (prop.price < 5000 || prop.price > 10000)
      ) {
        return false;
      }
      if (searchFilters.budget === "10000_plus" && prop.price <= 10000) {
        return false;
      }

      // Verified Video filter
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
    <section
      id="stays"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9972B]">
            Handpicked &amp; Field-Audited
          </span>
          <h2 className="font-serif-luxury text-2xl sm:text-4xl font-semibold text-[#071A3A] mt-1">
            Curated Stays &amp; Fine Dining
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Showing{" "}
            <span className="font-semibold text-[#071A3A]">
              {filteredProperties.length}
            </span>{" "}
            {filteredProperties.length === 1 ? "property" : "properties"}
            {searchFilters.destination !== "All Uttarakhand"
              ? ` in ${searchFilters.destination}`
              : " across Uttarakhand"}
            . Every price updates live with partner inventory.
          </p>
        </div>

        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="self-start md:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-300 bg-white text-xs font-semibold text-[#071A3A] hover:bg-[#F5E8C2]/40 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#C9972B]" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      {/* Interactive Filter Toolbar */}
      <div className="mt-7 bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Property Type Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {PROPERTY_TYPES.map((type) => {
              const active = searchFilters.type === type;
              return (
                <button
                  key={type}
                  onClick={() => updateSearchFilters({ type })}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? "bg-[#071A3A] text-[#F5E8C2] shadow-sm"
                      : "bg-[#F8FAFC] text-slate-600 hover:bg-[#F5E8C2]/50 hover:text-[#071A3A] border border-slate-200/80"
                  }`}
                >
                  {type === "All" ? "All Stays & Dining" : type}
                </button>
              );
            })}
          </div>

          {/* Right Controls: Budget + Verified Video Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Budget Pills */}
            <div className="flex items-center gap-1.5 bg-[#F8FAFC] p-1 rounded-xl border border-slate-200/80">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C9972B] ml-2 hidden sm:inline" />
              {BUDGET_FILTERS.map((b) => {
                const active = searchFilters.budget === b.id;
                return (
                  <button
                    key={b.id}
                    onClick={() => updateSearchFilters({ budget: b.id })}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-white text-[#071A3A] shadow-xs border border-[#C9972B]/50"
                        : "text-slate-600 hover:text-[#071A3A]"
                    }`}
                  >
                    {b.label}
                  </button>
                );
              })}
            </div>

            {/* Verified Video Toggle */}
            <button
              type="button"
              role="switch"
              aria-checked={searchFilters.verifiedVideoOnly}
              onClick={() =>
                updateSearchFilters({
                  verifiedVideoOnly: !searchFilters.verifiedVideoOnly,
                })
              }
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                searchFilters.verifiedVideoOnly
                  ? "bg-[#F5E8C2] border-[#C9972B] text-[#071A3A]"
                  : "bg-[#F8FAFC] border-slate-200 text-slate-700 hover:border-[#C9972B]/60"
              }`}
            >
              <Video
                className={`w-3.5 h-3.5 ${
                  searchFilters.verifiedVideoOnly
                    ? "text-[#071A3A]"
                    : "text-[#C9972B]"
                }`}
              />
              <span>Verified Video Available</span>
              <span
                className={`w-7 h-4 rounded-full p-0.5 transition-colors flex items-center ${
                  searchFilters.verifiedVideoOnly
                    ? "bg-[#071A3A] justify-end"
                    : "bg-slate-300 justify-start"
                }`}
              >
                <span className="w-3 h-3 rounded-full bg-white shadow-xs" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Property Grid */}
      {filteredProperties.length === 0 ? (
        <div className="mt-10 bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <p className="font-serif-luxury text-xl text-[#071A3A] font-semibold">
            No curated stays match your current filters
          </p>
          <p className="text-sm text-slate-500 mt-1.5">
            Try clearing your destination or budget filter to explore all verified
            Uttarakhand sanctuaries.
          </p>
          <button
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#071A3A] text-[#F5E8C2] text-sm font-semibold hover:bg-[#0F2B5B] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-[#C9972B]" />
            <span>Show All Properties</span>
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredProperties.map((property) => {
            const availableRooms = property.rooms.filter(
              (r) => r.isAvailable && r.availableCount > 0
            );
            const totalUnits = availableRooms.reduce(
              (acc, r) => acc + r.availableCount,
              0
            );
            const isSoldOut = availableRooms.length === 0;
            const lowestAvailablePrice =
              availableRooms.length > 0
                ? Math.min(...availableRooms.map((r) => r.price))
                : property.price;

            return (
              <article
                key={property.id}
                onClick={() => setSelectedPropertyId(property.id)}
                className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#C9972B]/60 transition-all duration-300 flex flex-col cursor-pointer"
              >
                {/* Cover Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <SafeImage
                    src={property.image}
                    alt={property.name}
                    className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                      isSoldOut ? "grayscale-[45%] opacity-85" : ""
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071A3A]/70 via-transparent to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    {property.verifiedVideo ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#C9972B] text-[#071A3A] text-[11px] font-bold shadow-md">
                        <Video className="w-3 h-3" />
                        <span>Verified Video</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F5E8C2] text-[#071A3A] text-[11px] font-bold shadow-sm">
                        <ShieldCheck className="w-3 h-3 text-[#C9972B]" />
                        <span>Photo Verified</span>
                      </span>
                    )}

                    <span className="px-2.5 py-1 rounded-full bg-[#071A3A]/85 backdrop-blur-sm text-white text-[11px] font-semibold border border-white/15">
                      {property.type}
                    </span>
                  </div>

                  {/* Bottom Image Overlay Info */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <div className="inline-flex items-center gap-1 text-xs font-medium bg-[#071A3A]/75 backdrop-blur-xs px-2.5 py-1 rounded-full">
                      <MapPin className="w-3.5 h-3.5 text-[#C9972B]" />
                      <span>{property.location}</span>
                    </div>

                    {isSoldOut ? (
                      <span className="px-2.5 py-1 rounded-full bg-rose-600 text-white text-[11px] font-bold uppercase tracking-wider shadow-sm">
                        Sold Out
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-950/80 text-emerald-200 text-[11px] font-semibold border border-emerald-400/30">
                        <BedDouble className="w-3 h-3" />
                        <span>
                          {totalUnits}{" "}
                          {property.type === "Restaurant"
                            ? "tables left"
                            : "suites left"}
                        </span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif-luxury text-lg font-semibold text-[#071A3A] group-hover:text-[#C9972B] transition-colors leading-snug">
                        {property.name}
                      </h3>
                      <div className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F5E8C2]/60 border border-[#C9972B]/30 text-xs font-bold text-[#071A3A]">
                        <Star className="w-3.5 h-3.5 fill-[#C9972B] text-[#C9972B]" />
                        <span>{property.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 mt-0.5">
                      {property.subLocation} · {property.reviewCount} verified
                      reviews
                    </p>

                    <p className="text-xs sm:text-sm text-slate-600 mt-3 line-clamp-2 leading-relaxed">
                      {property.description}
                    </p>
                  </div>

                  {/* Price & Action Footer */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-end justify-between gap-3">
                    <div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-bold text-[#071A3A]">
                          {formatINR(lowestAvailablePrice)}
                        </span>
                        <span className="text-xs text-slate-500">
                          {property.type === "Restaurant"
                            ? "/ table"
                            : "/ night"}
                        </span>
                      </div>
                      <p className="text-[11px] text-emerald-700 font-medium mt-0.5">
                        +12% GST · ₹0 Hidden Fee
                      </p>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        isSoldOut
                          ? "bg-slate-100 text-slate-500"
                          : "bg-[#071A3A] text-[#F5E8C2] group-hover:bg-[#C9972B] group-hover:text-[#071A3A]"
                      }`}
                    >
                      <span>{isSoldOut ? "View Details" : "View & Book"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
