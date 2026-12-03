"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import SafeImage from "@/components/SafeImage";

export default function HeroCardDeck({
  upcomingQueue,
  activeIndex,
  totalSlides,
  onSelectSlide,
  onPrev,
  onNext,
  isPaused,
  onHoverChange,
  autoplayDurationSec = 6,
}) {
  if (!upcomingQueue || totalSlides === 0) return null;

  const formattedSlide = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(totalSlides).padStart(2, "0");

  return (
    <div
      className="relative z-30 flex flex-col items-start lg:items-end gap-3.5 w-full"
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
    >
      {/* Circular Upcoming Card Deck */}
      <div className="w-full lg:w-auto overflow-x-auto lg:overflow-visible no-scrollbar pt-14 -mt-14 pb-2 px-1">
        <motion.div
          layout
          className="flex items-end gap-2.5 xl:gap-3 justify-start lg:justify-end"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {upcomingQueue.map(({ slide, slideIndex }, queuePos) => {
              const isUpNext = queuePos === 0;
              return (
                <motion.button
                  key={slide.id}
                  layout
                  type="button"
                  onClick={() => onSelectSlide(slideIndex)}
                  initial={{ opacity: 0, x: 90, scale: 0.82 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    y: -55,
                    scale: 0.88,
                    transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
                  }}
                  whileHover={{ y: -12, scale: 1.04 }}
                  transition={{
                    layout: { type: "spring", stiffness: 260, damping: 26 },
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative shrink-0 rounded-2xl overflow-hidden text-left cursor-pointer group transition-shadow duration-300 ${
                    isUpNext
                      ? "w-36 h-48 sm:w-40 sm:h-52 lg:w-[116px] lg:h-44 xl:w-[154px] xl:h-[212px] border-2 border-[#C9972B]/80 shadow-[0_14px_34px_rgba(201,151,43,0.28)]"
                      : "w-32 h-44 sm:w-36 sm:h-48 lg:w-[102px] lg:h-40 xl:w-[132px] xl:h-[188px] border border-white/20 opacity-85 hover:opacity-100 hover:border-[#C9972B]/85 hover:shadow-[0_16px_32px_rgba(4,16,38,0.65)]"
                  }`}
                >
                  <SafeImage
                    src={slide.image}
                    alt={slide.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#041026]/95 via-[#071A3A]/25 to-transparent" />

                  {/* UP NEXT Badge on First Card */}
                  {isUpNext && (
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#C9972B] text-[#041026] text-[9px] font-bold uppercase tracking-[0.18em] shadow-md">
                      UP NEXT
                    </span>
                  )}

                  {/* Card Footer Copy */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-[#C9972B] font-semibold">
                      <MapPin className="w-2.5 h-2.5 shrink-0" />
                      <span className="truncate">{slide.location}</span>
                    </div>
                    <p className="font-serif-luxury text-sm sm:text-base font-semibold text-[#F5E8C2] leading-tight mt-0.5 line-clamp-2">
                      {slide.name}
                    </p>
                  </div>

                  {/* Live 6-second Gold Autoplay Progress Bar along bottom edge of UP NEXT */}
                  {isUpNext && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/15">
                      <motion.div
                        key={`autoplay-${slide.id}-${activeIndex}-${
                          isPaused ? "paused" : "running"
                        }`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused ? 0 : 1 }}
                        transition={{
                          duration: isPaused ? 0 : autoplayDurationSec,
                          ease: "linear",
                        }}
                        style={{ transformOrigin: "left" }}
                        className="h-full bg-[#C9972B]"
                      />
                    </div>
                  )}
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Controls + Tabular Counter beneath Deck */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous slide"
            className="w-9 h-9 rounded-full bg-[#071A3A]/65 hover:bg-[#C9972B] text-white hover:text-[#071A3A] backdrop-blur-xl border border-white/20 hover:border-[#C9972B] flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next slide"
            className="w-9 h-9 rounded-full bg-[#071A3A]/65 hover:bg-[#C9972B] text-white hover:text-[#071A3A] backdrop-blur-xl border border-white/20 hover:border-[#C9972B] flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="px-3.5 py-1.5 rounded-full bg-[#041026]/70 backdrop-blur-xl border border-white/15 text-xs font-semibold tracking-widest tabular-nums text-[#F5E8C2]">
          {formattedSlide} <span className="text-white/35">/</span>{" "}
          <span className="text-white/75">{formattedTotal}</span>
        </div>

        {isPaused && (
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#F5E8C2]/75">
            Paused
          </span>
        )}
      </div>
    </div>
  );
}
