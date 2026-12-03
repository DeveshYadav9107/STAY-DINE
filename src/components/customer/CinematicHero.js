"use client";

import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Video, Maximize2, EyeOff, Sparkles, Compass, Mountain } from "lucide-react";
import { useGavora } from "@/context/GavoraContext";
import { formatINR } from "@/utils/formatters";
import HeroNavbar from "@/components/customer/HeroNavbar";
import GlassSearchBar from "@/components/customer/GlassSearchBar";
import HeroCardDeck from "@/components/customer/HeroCardDeck";
import SafeImage from "@/components/SafeImage";

const AUTOPLAY_SEC = 6;
const TRANSITION_LOCK_MS = 650;
const LUXURY_EASE = [0.22, 1, 0.36, 1];

function PortalBackgroundImage({ src, alt, animateFromPortal }) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#041026] via-[#071A3A] to-[#0D244D]">
        <Mountain className="w-12 h-12 text-[#C9972B] mb-2" />
        <span className="font-serif-luxury text-2xl text-[#F5E8C2]">{alt}</span>
      </div>
    );
  }

  return (
    <motion.img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      initial={{ scale: animateFromPortal ? 1.2 : 1.03 }}
      animate={{ scale: 1.03 }}
      transition={{ duration: 1.1, ease: LUXURY_EASE }}
      className="w-full h-full object-cover object-center"
    />
  );
}

export default function CinematicHero() {
  const { heroProperties, openPropertyModal, searchFilters } = useGavora();
  const slides = heroProperties;

  const [slideState, setSlideState] = useState({
    activeIndex: 0,
    prevIndex: 0,
    hasTransitioned: false,
  });
  const [isPaused, setIsPaused] = useState(false);
  const [isExploreMode, setIsExploreMode] = useState(false);
  const [activeHotspotIdx, setActiveHotspotIdx] = useState(0);

  const lockRef = useRef(false);
  const lockTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    };
  }, []);

  const totalSlides = slides.length;
  const safeActiveIndex =
    totalSlides > 0 ? slideState.activeIndex % totalSlides : 0;
  const safePrevIndex =
    totalSlides > 0 ? slideState.prevIndex % totalSlides : 0;

  const activeSlide = slides[safeActiveIndex];
  const prevSlide = slides[safePrevIndex];

  const triggerSlideChange = useCallback(
    (targetIdx) => {
      if (totalSlides <= 1 || lockRef.current) return;
      const normalizedTarget =
        ((targetIdx % totalSlides) + totalSlides) % totalSlides;
      if (normalizedTarget === safeActiveIndex) return;

      lockRef.current = true;
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
      lockTimerRef.current = setTimeout(() => {
        lockRef.current = false;
      }, TRANSITION_LOCK_MS);

      setSlideState((curr) => ({
        prevIndex: curr.activeIndex % totalSlides,
        activeIndex: normalizedTarget,
        hasTransitioned: true,
      }));
    },
    [totalSlides, safeActiveIndex]
  );

  const goNext = useCallback(() => {
    triggerSlideChange(safeActiveIndex + 1);
  }, [triggerSlideChange, safeActiveIndex]);

  const goPrev = useCallback(() => {
    triggerSlideChange(safeActiveIndex - 1);
  }, [triggerSlideChange, safeActiveIndex]);

  // 6-second Autoplay Timer (pauses on deck hover or Explore Mode)
  useEffect(() => {
    if (isPaused || isExploreMode || totalSlides <= 1) return;
    const timer = setInterval(() => {
      goNext();
    }, AUTOPLAY_SEC * 1000);
    return () => clearInterval(timer);
  }, [isPaused, isExploreMode, totalSlides, goNext, safeActiveIndex]);

  // Circular upcoming queue of the remaining 4 slides starting from activeIndex + 1
  const upcomingQueue = useMemo(() => {
    if (totalSlides <= 1) return [];
    return Array.from({ length: totalSlides - 1 }, (_, offset) => {
      const slideIndex = (safeActiveIndex + 1 + offset) % totalSlides;
      return {
        slide: slides[slideIndex],
        slideIndex,
      };
    });
  }, [slides, safeActiveIndex, totalSlides]);

  if (!activeSlide) return null;

  const availableRooms = activeSlide.rooms.filter(
    (r) => r.isAvailable && r.availableCount > 0
  );
  const displayPrice =
    availableRooms.length > 0
      ? Math.min(...availableRooms.map((r) => r.price))
      : activeSlide.price;
  const isSoldOut = availableRooms.length === 0;

  const titleLines = activeSlide.heroTitleLines || [activeSlide.name];
  const hotspots = activeSlide.hotspots || [
    {
      label: activeSlide.subLocation,
      x: "42%",
      y: "48%",
      detail: "Uncut on-site video audited by GAVORA",
    },
  ];

  const glassSearchKey = `${searchFilters.destination}-${searchFilters.checkIn}-${searchFilters.checkOut}-${searchFilters.guests}`;

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#041026] flex flex-col justify-between">
      {/* LAYER 1: Previous Scene (z-0, static underneath -> pushes subtly back, zero black flash) */}
      {prevSlide && (
        <motion.div
          key={`prev-layer-${prevSlide.id}-${safeActiveIndex}`}
          initial={{ scale: 1, filter: "brightness(1)" }}
          animate={
            slideState.hasTransitioned
              ? { scale: 0.96, filter: "brightness(0.65)" }
              : { scale: 1, filter: "brightness(1)" }
          }
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="absolute inset-0 z-0 pointer-events-none"
        >
          <SafeImage
            src={prevSlide.image}
            alt={prevSlide.name}
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
        </motion.div>
      )}

      {/* LAYER 2: Newly Active Scene (z-10, center card portal clipPath expansion + counter-zoom) */}
      <motion.div
        key={activeSlide.id}
        initial={
          slideState.hasTransitioned
            ? {
              clipPath: "inset(20% 26% 20% 26% round 24px)",
              opacity: 0.9,
            }
            : {
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              opacity: 1,
            }
        }
        animate={{
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          opacity: 1,
        }}
        transition={{ duration: 0.85, ease: LUXURY_EASE }}
        className="absolute inset-0 z-10 overflow-hidden pointer-events-none"
      >
        <PortalBackgroundImage
          src={activeSlide.image}
          alt={activeSlide.name}
          animateFromPortal={slideState.hasTransitioned}
        />
      </motion.div>

      {/* Directional Navy Vignette Overlays */}
      <div
        className={`absolute inset-0 z-10 pointer-events-none transition-opacity duration-700 ${isExploreMode
            ? "bg-gradient-to-t from-[#071A3A]/70 via-transparent to-[#041026]/25"
            : "bg-gradient-to-r from-[#071A3A]/85 via-[#071A3A]/35 to-transparent"
          }`}
      />
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#071A3A]/80 via-transparent to-[#041026]/45" />

      {/* Floating Glass Navbar */}
      <HeroNavbar isExploreMode={isExploreMode} />

      {/* Explore Mode Architectural Hotspots */}
      <AnimatePresence>
        {isExploreMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0 z-30"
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

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-center px-4">
              <div className="px-4 py-1.5 rounded-full bg-[#041026]/70 backdrop-blur-xl border border-white/15 text-xs text-[#F5E8C2]">
                {activeSlide.name} · {activeSlide.subLocation}
              </div>
              <button
                type="button"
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

      {/* Main Editorial Stage + Lower Deck/Search */}
      <motion.div
        animate={{
          opacity: isExploreMode ? 0 : 1,
          y: isExploreMode ? 24 : 0,
        }}
        transition={{ duration: 0.45, ease: LUXURY_EASE }}
        className={`relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-8 pt-8 pb-8 sm:pb-10 flex-1 flex flex-col justify-between gap-8 ${isExploreMode ? "pointer-events-none" : ""
          }`}
      >
        {/* Synced Left Editorial Masked Reveal */}
        <div className="max-w-3xl my-auto pt-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
            >
              {/* Eyebrow Mask */}
              <div className="overflow-hidden">
                <motion.div
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-40%", opacity: 0 }}
                  transition={{ duration: 0.55, ease: LUXURY_EASE }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#071A3A]/75 backdrop-blur-xl border border-[#C9972B]/45 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F5E8C2]"
                >
                  <Sparkles className="w-3 h-3 text-[#C9972B]" />
                  <span>
                    UTTARAKHAND • {activeSlide.location.toUpperCase()} •{" "}
                    {activeSlide.rating.toFixed(1)} ★
                  </span>
                </motion.div>
              </div>

              {/* Oversized Masked Display Title */}
              <h1 className="mt-5 font-serif-luxury text-5xl sm:text-6xl md:text-7xl font-semibold text-[#F5E8C2] leading-[0.98] tracking-tight">
                {titleLines.map((line, idx) => (
                  <span
                    key={`${activeSlide.id}-${line}-${idx}`}
                    className="block overflow-hidden py-0.5"
                  >
                    <motion.span
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: "-40%", opacity: 0 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.08 * (idx + 1),
                        ease: LUXURY_EASE,
                      }}
                      className={`block ${idx === titleLines.length - 1 ? "italic font-medium" : ""
                        }`}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>

              {/* Poetic Subtitle Mask */}
              <div className="overflow-hidden mt-4">
                <motion.p
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-40%", opacity: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.08 * (titleLines.length + 1),
                    ease: LUXURY_EASE,
                  }}
                  className="text-sm sm:text-base text-slate-200/95 max-w-xl leading-relaxed"
                >
                  {activeSlide.heroPoeticLine}
                </motion.p>
              </div>

              {/* Transparent Rate Badge Mask */}
              <div className="overflow-hidden mt-3">
                <motion.div
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-40%", opacity: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.08 * (titleLines.length + 2),
                    ease: LUXURY_EASE,
                  }}
                  className="inline-flex flex-wrap items-center gap-2.5 text-xs"
                >
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[#F5E8C2] font-semibold">
                    {isSoldOut
                      ? "Currently Sold Out · Check Alternate Dates"
                      : `From ${formatINR(displayPrice)} / night • ₹0 Hidden Fees`}
                  </span>
                  <span className="text-slate-300/80 hidden sm:inline">
                    &ldquo;See the real stay. Know the real price. Book with
                    confidence.&rdquo;
                  </span>
                </motion.div>
              </div>

              {/* Action Row */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.08 * (titleLines.length + 2.5),
                  ease: LUXURY_EASE,
                }}
                className="mt-6 flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => openPropertyModal(activeSlide.id, "video")}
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
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/20 text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4 text-[#C9972B]" />
                  <span>Explore Mode</span>
                </button>

                <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] text-slate-300/85 ml-1">
                  <Compass className="w-3.5 h-3.5 text-[#C9972B]" />
                  <span>{activeSlide.subLocation}</span>
                </span>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Lower Stage: Left Glass Search Bar (z-20) + Right Shuffling Card Deck (z-30) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <GlassSearchBar key={glassSearchKey} />
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <HeroCardDeck
              upcomingQueue={upcomingQueue}
              activeIndex={safeActiveIndex}
              totalSlides={totalSlides}
              onSelectSlide={triggerSlideChange}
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
