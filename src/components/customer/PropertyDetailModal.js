"use client";

import React, { useState, useEffect, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  MapPin,
  Star,
  Video,
  ShieldCheck,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Check,
  BedDouble,
  Sparkles,
  Wifi,
  Utensils,
  Mountain,
  Lock,
} from "lucide-react";
import { useGavora } from "@/context/GavoraContext";
import {
  formatINR,
  calculateNights,
  calculateBookingBreakdown,
} from "@/utils/formatters";
import SafeImage from "@/components/SafeImage";
import CheckoutModal from "@/components/customer/CheckoutModal";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function PropertyDetailModal() {
  const {
    selectedProperty,
    selectedPropertyInitialTab,
    setSelectedPropertyId,
    searchFilters,
    updateSearchFilters,
  } = useGavora();

  return (
    <AnimatePresence>
      {selectedProperty && (
        <PropertyDetailContent
          key={`${selectedProperty.id}-${selectedPropertyInitialTab}`}
          selectedProperty={selectedProperty}
          initialMediaTab={selectedPropertyInitialTab || "photos"}
          setSelectedPropertyId={setSelectedPropertyId}
          searchFilters={searchFilters}
          updateSearchFilters={updateSearchFilters}
        />
      )}
    </AnimatePresence>
  );
}

function PropertyDetailContent({
  selectedProperty,
  initialMediaTab,
  setSelectedPropertyId,
  searchFilters,
  updateSearchFilters,
}) {
  const firstAvailableRoom =
    selectedProperty.rooms.find(
      (r) => r.isAvailable && r.availableCount > 0
    ) || selectedProperty.rooms[0];

  const [activeMediaTab, setActiveMediaTab] = useState(initialMediaTab); // "photos" | "video"
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [selectedRoomId, setSelectedRoomId] = useState(
    firstAvailableRoom ? firstAvailableRoom.id : null
  );
  const [isPlayingVideo, setIsPlayingVideo] = useState(
    initialMediaTab === "video"
  );
  const [videoSeconds, setVideoSeconds] = useState(18);
  const [videoMuted, setVideoMuted] = useState(true);
  const [activeScene, setActiveScene] = useState("Arrival & Façade");
  const [checkoutData, setCheckoutData] = useState(null);

  useEffect(() => {
    if (!isPlayingVideo) return;
    const timer = setInterval(() => {
      setVideoSeconds((prev) => (prev >= 120 ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlayingVideo]);

  const selectedRoom = useMemo(() => {
    return (
      selectedProperty.rooms.find((r) => r.id === selectedRoomId) ||
      selectedProperty.rooms[0]
    );
  }, [selectedProperty, selectedRoomId]);

  const nights = calculateNights(searchFilters.checkIn, searchFilters.checkOut);
  const breakdown = useMemo(() => {
    return calculateBookingBreakdown(selectedRoom?.price || 0, nights);
  }, [selectedRoom, nights]);

  const gallery =
    selectedProperty.gallery && selectedProperty.gallery.length > 0
      ? selectedProperty.gallery
      : [selectedProperty.image];

  const isSelectedRoomSoldOut =
    !selectedRoom ||
    !selectedRoom.isAvailable ||
    selectedRoom.availableCount === 0;

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const sceneImages = {
    "Arrival & Façade": gallery[0],
    "Suite Walkthrough": gallery[1] || gallery[0],
    "Panorama View": gallery[2] || gallery[0],
  };

  const getAmenityIcon = (idx) => {
    const icons = [Mountain, Sparkles, Utensils, Wifi, ShieldCheck, Check];
    const Icon = icons[idx % icons.length];
    return <Icon className="w-4 h-4 text-[#C9972B] shrink-0" />;
  };

  const handleReserve = () => {
    if (isSelectedRoomSoldOut) return;
    setCheckoutData({
      property: selectedProperty,
      room: selectedRoom,
      checkIn: searchFilters.checkIn,
      checkOut: searchFilters.checkOut,
      guests: searchFilters.guests,
      breakdown,
    });
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-50 bg-[#041026]/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-5 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label={selectedProperty.name}
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.98 }}
          transition={{ duration: 0.45, ease: LUXURY_EASE }}
          className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl border border-[#C9972B]/30 overflow-hidden my-auto max-h-[94vh] flex flex-col"
        >
          {/* Dark Navy Editorial Header */}
          <div className="px-6 sm:px-8 py-5 bg-[#071A3A] text-white flex items-start justify-between gap-4 border-b border-[#C9972B]/35 shrink-0">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full bg-[#C9972B] text-[#071A3A] text-[10px] font-bold uppercase tracking-wider">
                  {selectedProperty.type}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 border border-[#C9972B]/40 text-[#F5E8C2] text-[11px] font-semibold">
                  <ShieldCheck className="w-3 h-3 text-[#C9972B]" />
                  <span>Verified On-Site by GAVORA Team</span>
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-300">
                  <Star className="w-3.5 h-3.5 fill-[#C9972B] text-[#C9972B]" />
                  <strong className="text-white">
                    {selectedProperty.rating.toFixed(1)}
                  </strong>{" "}
                  ({selectedProperty.reviewCount} reviews)
                </span>
              </div>

              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#F5E8C2]">
                {selectedProperty.name}
              </h2>
              <p className="text-xs text-slate-300 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#C9972B]" />
                <span>{selectedProperty.subLocation}</span>
              </p>
            </div>

            <button
              onClick={() => setSelectedPropertyId(null)}
              aria-label="Close property modal"
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="overflow-y-auto flex-1 p-5 sm:p-8 space-y-8">
            {/* Media Switcher */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="inline-flex rounded-full bg-[#FAF6EE] p-1 border border-[#071A3A]/10">
                  <button
                    onClick={() => {
                      setActiveMediaTab("photos");
                      setIsPlayingVideo(false);
                    }}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      activeMediaTab === "photos"
                        ? "bg-[#071A3A] text-[#F5E8C2] shadow-xs"
                        : "text-slate-600 hover:text-[#071A3A]"
                    }`}
                  >
                    Curated Photos ({gallery.length})
                  </button>
                  <button
                    onClick={() => {
                      setActiveMediaTab("video");
                      setIsPlayingVideo(true);
                    }}
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      activeMediaTab === "video"
                        ? "bg-[#C9972B] text-[#071A3A] shadow-xs"
                        : "text-[#071A3A] hover:text-[#C9972B]"
                    }`}
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>Verified Walkthrough Video</span>
                  </button>
                </div>

                <span className="text-[11px] font-semibold text-[#071A3A] bg-[#F5E8C2]/65 border border-[#C9972B]/40 px-3 py-1 rounded-full">
                  {selectedProperty.videoAuditor}
                </span>
              </div>

              {activeMediaTab === "photos" ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-9 relative aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 border border-[#071A3A]/10">
                    <SafeImage
                      src={gallery[activePhotoIndex]}
                      alt={`${selectedProperty.name} view ${activePhotoIndex + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:col-span-3 flex md:flex-col gap-2.5 overflow-x-auto md:overflow-visible">
                    {gallery.map((imgUrl, idx) => (
                      <button
                        key={imgUrl + idx}
                        onClick={() => setActivePhotoIndex(idx)}
                        className={`relative shrink-0 w-28 md:w-full aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                          activePhotoIndex === idx
                            ? "border-[#C9972B] ring-2 ring-[#C9972B]/25"
                            : "border-transparent opacity-70 hover:opacity-100"
                        }`}
                      >
                        <SafeImage
                          src={imgUrl}
                          alt={`Thumbnail ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                /* Verified Video Player Preview */
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#041026] border-2 border-[#C9972B]/55 shadow-xl">
                  <SafeImage
                    src={sceneImages[activeScene] || gallery[0]}
                    alt="Verified Walkthrough Video Preview"
                    className={`w-full h-full object-cover transition-transform duration-[4500ms] ease-linear ${
                      isPlayingVideo ? "scale-110" : "scale-100"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#041026]/90 via-[#071A3A]/20 to-[#041026]/60" />

                  {/* Gold Verification Seal + Scene Switcher */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#041026]/80 border border-[#C9972B]/60 text-[#F5E8C2] text-[11px] font-semibold backdrop-blur-md">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Verified On-Site by GAVORA Team</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {Object.keys(sceneImages).map((scene) => (
                        <button
                          key={scene}
                          onClick={() => setActiveScene(scene)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                            activeScene === scene
                              ? "bg-[#C9972B] text-[#071A3A]"
                              : "bg-black/45 text-white hover:bg-black/70"
                          }`}
                        >
                          {scene}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Center Play / Pause */}
                  <button
                    onClick={() => setIsPlayingVideo((p) => !p)}
                    aria-label={isPlayingVideo ? "Pause video" : "Play video"}
                    className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-[#C9972B] hover:bg-[#D9AA40] text-[#071A3A] flex items-center justify-center shadow-2xl transition-transform hover:scale-105 cursor-pointer"
                  >
                    {isPlayingVideo ? (
                      <Pause className="w-7 h-7 fill-current" />
                    ) : (
                      <Play className="w-7 h-7 fill-current ml-0.5" />
                    )}
                  </button>

                  {/* Scrubber & Controls */}
                  <div className="absolute bottom-0 inset-x-0 p-4 space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="120"
                      value={videoSeconds}
                      onChange={(e) => setVideoSeconds(Number(e.target.value))}
                      aria-label="Video walkthrough timestamp"
                      className="w-full accent-[#C9972B] h-1.5 cursor-pointer"
                    />
                    <div className="flex items-center justify-between text-xs text-white">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setIsPlayingVideo((p) => !p)}
                          className="font-semibold hover:text-[#F5E8C2] cursor-pointer"
                        >
                          {isPlayingVideo ? "Pause" : "Play"}
                        </button>
                        <span className="font-mono text-slate-300">
                          {formatTimer(videoSeconds)} /{" "}
                          {selectedProperty.videoDuration || "02:00"}
                        </span>
                        <span className="hidden sm:inline text-[#F5E8C2]">
                          {activeScene}
                        </span>
                      </div>

                      <button
                        onClick={() => setVideoMuted((m) => !m)}
                        className="inline-flex items-center gap-1 text-slate-200 hover:text-white cursor-pointer"
                      >
                        {videoMuted ? (
                          <VolumeX className="w-4 h-4" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                        <span className="text-[11px]">
                          {videoMuted ? "Muted" : "Ambient"}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Body Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Info + Rooms */}
              <div className="lg:col-span-7 space-y-7">
                <div>
                  <h3 className="font-serif-luxury text-2xl font-semibold text-[#071A3A]">
                    Editorial Overview
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {selectedProperty.description}
                  </p>
                </div>

                <div>
                  <h3 className="font-serif-luxury text-xl font-semibold text-[#071A3A] mb-3">
                    Curated Amenities
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {selectedProperty.amenities.map((amenity, idx) => (
                      <div
                        key={amenity}
                        className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#071A3A]/8 text-xs font-medium text-[#071A3A]"
                      >
                        {getAmenityIcon(idx)}
                        <span className="truncate">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-serif-luxury text-xl font-semibold text-[#071A3A] mb-3">
                    {selectedProperty.type === "Fine Dining"
                      ? "Select Dining Tier"
                      : "Select Room Category"}
                  </h3>
                  <div className="space-y-3">
                    {selectedProperty.rooms.map((room) => {
                      const isSelected = selectedRoom?.id === room.id;
                      const soldOut =
                        !room.isAvailable || room.availableCount === 0;
                      return (
                        <button
                          key={room.id}
                          type="button"
                          onClick={() => setSelectedRoomId(room.id)}
                          className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer ${
                            isSelected
                              ? "border-[#C9972B] bg-[#FAF6EE] shadow-xs"
                              : "border-[#071A3A]/10 bg-white hover:border-[#071A3A]/25"
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-sm text-[#071A3A]">
                                {room.name}
                              </span>
                              {soldOut ? (
                                <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold uppercase">
                                  Sold Out
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                                  <BedDouble className="w-3 h-3" />
                                  {room.availableCount} left
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-500 mt-1">
                              {room.size}
                            </p>
                          </div>

                          <div className="text-left sm:text-right">
                            <div className="text-lg font-bold text-[#071A3A]">
                              {formatINR(room.price)}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {selectedProperty.type === "Fine Dining"
                                ? "per reservation"
                                : "per night"}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Sticky Transparent Price Card */}
              <div className="lg:col-span-5">
                <div className="sticky top-4 bg-[#FAF6EE] border border-[#C9972B]/30 rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between pb-3.5 border-b border-[#071A3A]/10">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9972B]">
                        Transparent Price Ledger
                      </span>
                      <h3 className="font-serif-luxury text-2xl font-semibold text-[#071A3A]">
                        Exact Stay Total
                      </h3>
                    </div>
                    <ShieldCheck className="w-6 h-6 text-[#C9972B]" />
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <div className="bg-white p-2.5 rounded-xl border border-[#071A3A]/10">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Check-in
                      </label>
                      <input
                        type="date"
                        value={searchFilters.checkIn}
                        onChange={(e) =>
                          updateSearchFilters({ checkIn: e.target.value })
                        }
                        className="w-full mt-0.5 text-xs font-semibold text-[#071A3A] focus:outline-none"
                      />
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-[#071A3A]/10">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Check-out
                      </label>
                      <input
                        type="date"
                        value={searchFilters.checkOut}
                        min={searchFilters.checkIn}
                        onChange={(e) =>
                          updateSearchFilters({ checkOut: e.target.value })
                        }
                        className="w-full mt-0.5 text-xs font-semibold text-[#071A3A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-5 space-y-3 text-sm">
                    <div className="flex items-center justify-between text-slate-700">
                      <span>
                        Room rate ({formatINR(breakdown.nightlyPrice)} ×{" "}
                        {breakdown.nights}{" "}
                        {breakdown.nights === 1 ? "night" : "nights"})
                      </span>
                      <span className="font-semibold text-[#071A3A]">
                        {formatINR(breakdown.baseAmount)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-slate-700">
                      <span>GST (12%)</span>
                      <span className="font-semibold text-[#071A3A]">
                        {formatINR(breakdown.gstAmount)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-emerald-700 font-semibold">
                      <span>Hidden Platform Charges</span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-full bg-[#F5E8C2] text-[#071A3A] text-[10px] font-bold uppercase border border-[#C9972B]/40">
                          Zero Fee
                        </span>
                        <span>{formatINR(breakdown.platformHiddenFee)}</span>
                      </span>
                    </div>

                    <div className="pt-3.5 border-t border-[#071A3A]/15 flex items-center justify-between">
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Final Total
                        </div>
                        <div className="text-[11px] text-slate-500">
                          For {searchFilters.guests}{" "}
                          {searchFilters.guests === 1 ? "guest" : "guests"} ·
                          All taxes included
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-[#071A3A]">
                        {formatINR(breakdown.totalAmount)}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleReserve}
                    disabled={isSelectedRoomSoldOut}
                    className={`mt-6 w-full py-3.5 px-5 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg ${
                      isSelectedRoomSoldOut
                        ? "bg-slate-200 text-slate-500 cursor-not-allowed shadow-none"
                        : "bg-[#C9972B] hover:bg-[#D9AA40] text-[#071A3A] shadow-[#C9972B]/25 cursor-pointer"
                    }`}
                  >
                    <Lock className="w-4 h-4" />
                    <span>
                      {isSelectedRoomSoldOut
                        ? "Selected Room Sold Out"
                        : "Reserve with Confidence"}
                    </span>
                  </button>

                  <p className="mt-3 text-center text-[11px] text-slate-500">
                    Instant confirmation · Fair cancellation in My Bookings
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {checkoutData && (
        <CheckoutModal
          checkoutData={checkoutData}
          onClose={() => setCheckoutData(null)}
          onDone={() => {
            setCheckoutData(null);
            setSelectedPropertyId(null);
          }}
        />
      )}
    </>
  );
}
