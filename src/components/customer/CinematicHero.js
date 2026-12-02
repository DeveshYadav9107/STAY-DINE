"use client";

import React, { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Video, Maximize2, EyeOff, Sparkles, Compass } from "lucide-react";
import { useGavora } from "@/context/GavoraContext";
import { formatINR } from "@/utils/formatters";
import HeroNavbar from "@/components/customer/HeroNavbar";
import GlassSearchBar from "@/components/customer/GlassSearchBar";
import HeroCardDeck from "@/components/customer/HeroCardDeck";
import SafeImage from "@/components/SafeImage";

const AUTOPLAY_SEC = 6;
const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function CinematicHero() {
  const { heroProperties, openPropertyModal, searchFilters } = useGavora();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isExploreMode, setIsExploreMode] = useState(false);
  const [activeHotspotIdx, setActiveHotspotIdx] = useState(0);

  const safeIndex =
    heroProperties.length > 0 ? activeIndex % heroProperties.length : 0;
  const activeProp = heroProperties[safeIndex];

  const goNext = useCallback(() => {
    if (heroProperties.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % heroProperties.length);
  }, [heroProperties.length]);

  const goPrev = useCallback(() => {
    if (heroProperties.length <= 1) return;
    setActiveIndex(
      (prev) => (prev - 1 + heroProperties.length) % heroProperties.length
    );
  }, [heroProperties.length]);

  useEffect(() => {
    if (isPaused || isExploreMode || heroProperties.length <= 1) return;
    const timer = setInterval(goNext, AUTOPLAY_SEC * 1000);
    return () => clearInterval(timer);
  }, [isPaused, isExploreMode, heroProperties.length, goNext, safeIndex]);

  if (!activeProp) return null;

  const availableRooms = activeProp.rooms.filter(
    (r) => r.isAvailable && r.availableCount > 0
  );
  const displayPrice =
    availableRooms.length > 0
      ? Math.min(...availableRooms.map((r) => r.price))
      : activeProp.price;
  const isSoldOut = availableRooms.length === 0;

  const titleLines = activeProp.heroTitleLines || [activeProp.name];
  const hotspots = activeProp.hotspots || [
    {
      label: activeProp.subLocation,
      x: "42%",
      y: "48%",
      detail: "Uncut on-site video audited by GAVORA",
    },
  ];

  const glassSearchKey = `${searchFilters.destination}-${searchFilters.checkIn}-${searchFilters.checkOut}-${searchFilters.guests}`;

  return (
    <section className="min-h-screen relative overflow-hidden bg-[#041026] flex flex-col justify-between">
      {/* Full-Screen Expanding Scene Background */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={activeProp.id}
            initial={{
              opacity: 0,
              scale: 1.07,
              clipPath: "inset(6% 4% 6% 4% round 28px)",
            }}
            animate={{
              opacity: 1,
              scale: 1,
              clipPath: "inset(0% 0% 0% 0% round 0px)",
            }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.95, ease: LUXURY_EASE }}
            className="absolute inset-0"
          >
            <motion.div
              animate={{ scale: [1, 1.06] }}
              transition={{ duration: 10, ease: "linear" }}
              className="w-full h-full"
            >
              <SafeImage
                src={activeProp.image}
                alt={activeProp.name}
                className="w-full h-full object-cover object-center"
                loading="eager"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Directional Vignette Overlays */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            isExploreMode
              ? "bg-gradient-to-t from-[#041026]/75 via-transparent to-[#041026]/30"
              : "bg-gradient-to-r from-[#041026]/92 via-[#071A3A]/58 to-[#041026]/35"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#041026]/90 via-transparent to-[#041026]/55" />
      </div>

      {/* Floating Glass Navbar */}
      <HeroNavbar isExploreMode={isExploreMode} />

      {/* Explore Mode Architectural Hotspots */}
      <AnimatePresence>
        {isExploreMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-20"
          >
            {hotspots.map((spot, idx) => {
              const isSelected = activeHotspotIdx === idx;
              return (
                <div
                  key={spot.label}
                  style={{ left: spot.x, top: spot.y }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <button
                    type="button"
                    onClick={() => setActiveHotspotIdx(idx)}
                    className="group flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#041026]/75 backdrop-blur-xl border border-[#C9972B]/65 text-white shadow-2xl cursor-pointer hover:bg-[#071A3A]"
                  >
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9972B] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#C9972B]" />
                    </span>
                    <span className="text-xs font-semibold text-[#F5E8C2]">
                      {spot.label}
                    </span>
                  </button>

                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 w-56 p-3 rounded-xl bg-[#041026]/85 backdrop-blur-xl border border-white/15 text-xs text-slate-200 shadow-2xl"
                    >
                      <div className="font-semibold text-[#C9972B] mb-0.5">
                        {spot.label}
                      </div>
                      <div>{spot.detail}</div>
                    </motion.div>
                  )}
                </div>
              );
            })}

            {/* Exit Explore Mode Floating Pill */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-center px-4">
              <div className="px-4 py-1.5 rounded-full bg-[#041026]/70 backdrop-blur-xl border border-white/15 text-xs text-[#F5E8C2]">
                {activeProp.name} · {activeProp.subLocation}
              </div>
              <button
                onClick={() => setIsExploreMode(false)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C9972B] hover:bg-[#D9AA40] text-[#071A3A] text-xs font-bold shadow-2xl cursor-pointer transition-colors"
              >
                <EyeOff className="w-4 h-4" />
                <span>Exit Explore Mode</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Editorial Hero Content + Bottom Stage */}
      <motion.div
        animate={{
          opacity: isExploreMode ? 0 : 1,
          y: isExploreMode ? 24 : 0,
        }}
        transition={{ duration: 0.5, ease: LUXURY_EASE }}
        className={`relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-8 pt-10 pb-8 sm:pb-10 flex-1 flex flex-col justify-between gap-10 ${
          isExploreMode ? "pointer-events-none" : ""
        }`}
      >
        {/* Left Editorial Content */}
        <div className="max-w-3xl my-auto pt-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProp.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: LUXURY_EASE }}
            >
              {/* Eyebrow Pill */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: LUXURY_EASE }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#071A3A]/70 backdrop-blur-xl border border-[#C9972B]/45 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F5E8C2]"
              >
                <Sparkles className="w-3 h-3 text-[#C9972B]" />
                <span>
                  UTTARAKHAND • VERIFIED STAY • {activeProp.rating.toFixed(1)} ★
                </span>
              </motion.div>

              {/* Oversized Masked Display Title */}
              <h1 className="mt-5 font-serif-luxury text-5xl sm:text-6xl md:text-7xl font-semibold text-[#F5E8C2] leading-[0.98] tracking-tight">
                {titleLines.map((line, idx) => (
                  <span key={line + idx} className="block overflow-hidden py-0.5">
                    <motion.span
                      initial={{ y: 48, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.08 * idx,
                        ease: LUXURY_EASE,
                      }}
                      className={`block ${
                        idx === titleLines.length - 1 ? "italic font-medium" : ""
                      }`}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>

              {/* Poetic 1-Line Description + Transparent Tariff Badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: LUXURY_EASE }}
                className="mt-4 space-y-3"
              >
                <p className="text-sm sm:text-base text-slate-200/90 max-w-xl leading-relaxed">
                  {activeProp.heroPoeticLine}
                </p>

                <div className="inline-flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[#F5E8C2] font-semibold">
                    {isSoldOut
                      ? "Currently Sold Out · Check Alternate Dates"
                      : `From ${formatINR(displayPrice)} / night • ₹0 Hidden Fees`}
                  </span>
                  <span className="text-slate-300/80 hidden sm:inline">
                    &ldquo;See the real stay. Know the real price. Book with
                    confidence.&rdquo;
                  </span>
                </div>
              </motion.div>

              {/* Action Row */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28, ease: LUXURY_EASE }}
                className="mt-6 flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => openPropertyModal(activeProp.id, "video")}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#C9972B] hover:bg-[#D9AA40] text-[#071A3A] text-xs sm:text-sm font-bold shadow-xl shadow-[#C9972B]/25 transition-all cursor-pointer"
                >
                  <Video className="w-4 h-4" />
                  <span>View Stay &amp; Real Video</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveHotspotIdx(0);
                    setIsExploreMode(true);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white/10 hover:bg-white/18 backdrop-blur-xl border border-white/20 text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4 text-[#C9972B]" />
                  <span>Explore Mode</span>
                </button>

                <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] text-slate-300/80 ml-1">
                  <Compass className="w-3.5 h-3.5 text-[#C9972B]" />
                  <span>{activeProp.subLocation}</span>
                </span>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Lower Hero Stage: Frosted Glass Search Bar (Left) + Expanding Card Deck (Right) */}
        <div className="grid grid-cols-1 xl:grid-cols-12 items-end gap-6">
          <div className="xl:col-span-6">
            <GlassSearchBar key={glassSearchKey} />
          </div>

          <div className="xl:col-span-6">
            <HeroCardDeck
              properties={heroProperties}
              activeIndex={safeIndex}
              onSelectIndex={(idx) => setActiveIndex(idx)}
              onPrev={goPrev}
              onNext={goNext}
              isPaused={isPaused}
              onHoverChange={setIsPaused}
              autoplayDurationSec={AUTOPLAY_SEC}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
