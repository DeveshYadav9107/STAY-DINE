"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import SafeImage from "@/components/SafeImage";

export default function HeroCardDeck({
  properties,
  activeIndex,
  onSelectIndex,
  onPrev,
  onNext,
  isPaused,
  onHoverChange,
  autoplayDurationSec = 6,
}) {
  if (!properties || properties.length === 0) return null;

  const formattedSlide = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(properties.length).padStart(2, "0");

  return (
    <div
      className="flex flex-col items-start xl:items-end gap-3"
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
    >
      {/* Controls + Tabular Slide Counter */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous featured sanctuary"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next featured sanctuary"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="px-3 py-1 rounded-full bg-[#041026]/65 backdrop-blur-xl border border-white/15 text-xs font-medium tracking-widest tabular-nums text-[#F5E8C2]">
          {formattedSlide} <span className="text-white/40">/</span>{" "}
          <span className="text-white/70">{formattedTotal}</span>
        </div>

        {isPaused && (
          <span className="hidden sm:inline-block text-[10px] uppercase tracking-widest text-[#F5E8C2]/70">
            Paused
          </span>
        )}
      </div>

      {/* Horizontal Card Deck */}
      <div className="flex items-end gap-3 overflow-x-auto no-scrollbar max-w-full py-1 px-0.5">
        {properties.map((prop, idx) => {
          const isActive = idx === activeIndex;
          return (
            <motion.button
              key={prop.id}
              type="button"
              onClick={() => onSelectIndex(idx)}
              whileHover={{ y: isActive ? 0 : -6 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={`relative shrink-0 w-36 h-48 md:w-40 md:h-52 rounded-2xl overflow-hidden text-left transition-all cursor-pointer group ${
                isActive
                  ? "border-2 border-[#C9972B] shadow-[0_0_28px_rgba(201,151,43,0.35)] scale-[1.03]"
                  : "border border-white/20 opacity-80 hover:opacity-100"
              }`}
            >
              <SafeImage
                src={prop.image}
                alt={prop.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041026]/95 via-[#041026]/25 to-transparent" />

              {/* Card Text */}
              <div className="absolute bottom-3 left-3 right-3">
                <div className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-[#C9972B] font-semibold">
                  <MapPin className="w-2.5 h-2.5" />
                  <span>{prop.location}</span>
                </div>
                <p className="font-serif-luxury text-sm md:text-base font-semibold text-[#F5E8C2] leading-tight mt-0.5 line-clamp-2">
                  {prop.name}
                </p>
              </div>

              {/* Active Gold Autoplay Progress Bar */}
              {isActive && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/15">
                  <motion.div
                    key={`progress-${prop.id}-${activeIndex}-${isPaused ? "p" : "r"}`}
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
      </div>
    </div>
  );
}
