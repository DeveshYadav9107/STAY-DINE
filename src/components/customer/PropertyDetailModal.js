"use client";

import React, { useState, useEffect, useMemo } from "react";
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

export default function PropertyDetailModal() {
  const {
    selectedProperty,
    setSelectedPropertyId,
    searchFilters,
    updateSearchFilters,
  } = useGavora();

  if (!selectedProperty) return null;

  return (
    <PropertyDetailContent
      key={selectedProperty.id}
      selectedProperty={selectedProperty}
      setSelectedPropertyId={setSelectedPropertyId}
      searchFilters={searchFilters}
      updateSearchFilters={updateSearchFilters}
    />
  );
}

function PropertyDetailContent({
  selectedProperty,
  setSelectedPropertyId,
  searchFilters,
  updateSearchFilters,
}) {
  const firstAvailableRoom =
    selectedProperty.rooms.find(
      (r) => r.isAvailable && r.availableCount > 0
    ) || selectedProperty.rooms[0];

  const [activeMediaTab, setActiveMediaTab] = useState("gallery"); // "gallery" | "video"
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [selectedRoomId, setSelectedRoomId] = useState(
    firstAvailableRoom ? firstAvailableRoom.id : null
  );
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [videoSeconds, setVideoSeconds] = useState(14);
  const [videoMuted, setVideoMuted] = useState(true);
  const [activeScene, setActiveScene] = useState("Arrival & Courtyard");
  const [checkoutData, setCheckoutData] = useState(null);

  // Video tour timer simulation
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
    "Arrival & Courtyard": gallery[0],
    "Signature Suite": gallery[1] || gallery[0],
    "Scenic Horizon": gallery[2] || gallery[0],
  };

  const getAmenityIcon = (idx) => {
    const icons = [Mountain, Sparkles, Utensils, Wifi, ShieldCheck, Check];
    const Icon = icons[idx % icons.length];
    return <Icon className="w-4 h-4 text-[#C9972B] shrink-0" />;
  };

  const handleOpenCheckout = () => {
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
      <div
        className="fixed inset-0 z-50 bg-[#071A3A]/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label={selectedProperty.name}
      >
        <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl border border-[#C9972B]/30 overflow-hidden my-auto max-h-[92vh] flex flex-col">
          {/* Modal Header */}
          <div className="px-5 sm:px-7 py-4 bg-[#071A3A] text-white flex items-start justify-between gap-4 border-b border-[#C9972B]/40 shrink-0">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full bg-[#C9972B] text-[#071A3A] text-[11px] font-bold">
                  {selectedProperty.type}
                </span>
                {selectedProperty.verifiedVideo && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F5E8C2]/15 border border-[#C9972B]/50 text-[#F5E8C2] text-[11px] font-semibold">
                    <Video className="w-3 h-3 text-[#C9972B]" />
                    <span>Uncut Video Verified</span>
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-xs text-slate-300">
                  <Star className="w-3.5 h-3.5 fill-[#C9972B] text-[#C9972B]" />
                  <strong className="text-white">
                    {selectedProperty.rating.toFixed(1)}
                  </strong>{" "}
                  ({selectedProperty.reviewCount} reviews)
                </span>
              </div>
              <h2 className="font-serif-luxury text-xl sm:text-2xl font-semibold text-white">
                {selectedProperty.name}
              </h2>
              <p className="text-xs text-slate-300 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#C9972B]" />
                <span>{selectedProperty.subLocation}</span>
              </p>
            </div>

            <button
              onClick={() => setSelectedPropertyId(null)}
              aria-label="Close property details"
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="overflow-y-auto flex-1 p-5 sm:p-7 space-y-7">
            {/* Media Tabs + Viewer */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div className="inline-flex rounded-xl bg-[#F8FAFC] p-1 border border-slate-200">
                  <button
                    onClick={() => {
                      setActiveMediaTab("gallery");
                      setIsPlayingVideo(false);
                    }}
                    className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      activeMediaTab === "gallery"
                        ? "bg-[#071A3A] text-[#F5E8C2] shadow-xs"
                        : "text-slate-600 hover:text-[#071A3A]"
                    }`}
                  >
                    Photo Gallery ({gallery.length})
                  </button>
                  <button
                    onClick={() => {
                      setActiveMediaTab("video");
                      setIsPlayingVideo(true);
                    }}
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      activeMediaTab === "video"
                        ? "bg-[#C9972B] text-[#071A3A] shadow-xs"
                        : "text-slate-700 hover:text-[#071A3A]"
                    }`}
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>Watch Verified Property Video Tour</span>
                  </button>
                </div>

                <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                  {selectedProperty.videoAuditor || "Verified by Gavora Field Team"}
                </span>
              </div>

              {activeMediaTab === "gallery" ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-9 relative aspect-[16/9] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                    <SafeImage
                      src={gallery[activePhotoIndex]}
                      alt={`${selectedProperty.name} photo ${activePhotoIndex + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:col-span-3 flex md:flex-col gap-2 overflow-x-auto md:overflow-visible">
                    {gallery.map((imgUrl, idx) => (
                      <button
                        key={imgUrl + idx}
                        onClick={() => setActivePhotoIndex(idx)}
                        className={`relative shrink-0 w-28 md:w-full aspect-[16/10] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                          activePhotoIndex === idx
                            ? "border-[#C9972B] ring-2 ring-[#C9972B]/30"
                            : "border-transparent opacity-75 hover:opacity-100"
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
                /* Interactive Verified Video Tour Player */
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#071A3A] border-2 border-[#C9972B]/60 shadow-lg">
                  <SafeImage
                    src={sceneImages[activeScene] || gallery[0]}
                    alt="Verified Property Video Tour"
                    className={`w-full h-full object-cover transition-transform duration-[4000ms] ease-linear ${
                      isPlayingVideo ? "scale-110" : "scale-100"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071A3A]/90 via-[#071A3A]/20 to-[#071A3A]/60" />

                  {/* Top Video Watermark Bar */}
                  <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071A3A]/85 border border-[#C9972B]/60 text-white text-xs font-semibold backdrop-blur-sm">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>
                        GAVORA VERIFIED WALKTHROUGH ·{" "}
                        {selectedProperty.verifiedVideo
                          ? "UNCUT DAYLIGHT"
                          : "VERIFIED STUDIO TOUR"}
                      </span>
                    </div>

                    {/* Scene Switcher Pills */}
                    <div className="flex items-center gap-1.5">
                      {Object.keys(sceneImages).map((scene) => (
                        <button
                          key={scene}
                          onClick={() => setActiveScene(scene)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                            activeScene === scene
                              ? "bg-[#C9972B] text-[#071A3A]"
                              : "bg-black/45 text-white hover:bg-black/65"
                          }`}
                        >
                          {scene}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Center Play/Pause Button */}
                  <button
                    onClick={() => setIsPlayingVideo((p) => !p)}
                    aria-label={isPlayingVideo ? "Pause tour" : "Play tour"}
                    className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-[#C9972B]/95 hover:bg-[#C9972B] text-[#071A3A] flex items-center justify-center shadow-2xl transition-transform hover:scale-105 cursor-pointer"
                  >
                    {isPlayingVideo ? (
                      <Pause className="w-7 h-7 fill-current" />
                    ) : (
                      <Play className="w-7 h-7 fill-current ml-0.5" />
                    )}
                  </button>

                  {/* Bottom Player Controls */}
                  <div className="absolute bottom-0 inset-x-0 p-4 space-y-2">
                    <div className="w-full h-1.5 rounded-full bg-white/25 overflow-hidden">
                      <div
                        className="h-full bg-[#C9972B] transition-all duration-500"
                        style={{ width: `${(videoSeconds / 120) * 100}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs text-white">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setIsPlayingVideo((p) => !p)}
                          className="font-semibold hover:text-[#F5E8C2] cursor-pointer"
                        >
                          {isPlayingVideo ? "Pause" : "Play"}
                        </button>
                        <span className="text-slate-300 font-mono">
                          {formatTimer(videoSeconds)} /{" "}
                          {selectedProperty.videoDuration || "02:00"}
                        </span>
                        <span className="hidden sm:inline text-[#F5E8C2]">
                          Scene: {activeScene}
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
                          {videoMuted ? "Muted" : "Ambient Audio"}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Two-Column Body: Details + Rooms on left, Price Breakdown on right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
              <div className="lg:col-span-7 space-y-6">
                {/* About */}
                <div>
                  <h3 className="font-serif-luxury text-lg font-semibold text-[#071A3A]">
                    About this Sanctuary
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {selectedProperty.description}
                  </p>
                </div>

                {/* Amenities */}
                <div>
                  <h3 className="font-serif-luxury text-lg font-semibold text-[#071A3A] mb-3">
                    Curated Amenities
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {selectedProperty.amenities.map((amenity, idx) => (
                      <div
                        key={amenity}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200/80 text-xs font-medium text-[#071A3A]"
                      >
                        {getAmenityIcon(idx)}
                        <span className="truncate">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Room Selection */}
                <div>
                  <h3 className="font-serif-luxury text-lg font-semibold text-[#071A3A] mb-3">
                    {selectedProperty.type === "Restaurant"
                      ? "Select Dining Experience"
                      : "Select Room / Suite"}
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
                          className={`w-full text-left p-4 rounded-xl border-2 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer ${
                            isSelected
                              ? "border-[#C9972B] bg-[#F5E8C2]/25 shadow-xs"
                              : "border-slate-200 bg-white hover:border-slate-300"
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
                                  {room.availableCount} available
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
                              {selectedProperty.type === "Restaurant"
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

              {/* Transparent Price Breakdown Box */}
              <div className="lg:col-span-5">
                <div className="sticky top-4 bg-[#F8FAFC] rounded-2xl border border-[#C9972B]/50 p-5 shadow-sm">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9972B]">
                        100% Transparent Pricing
                      </span>
                      <h3 className="font-serif-luxury text-lg font-semibold text-[#071A3A]">
                        Price Breakdown
                      </h3>
                    </div>
                    <ShieldCheck className="w-6 h-6 text-[#C9972B]" />
                  </div>

                  {/* Quick Date & Guests Controls */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                      <label className="block text-[10px] font-bold uppercase text-slate-500">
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
                    <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                      <label className="block text-[10px] font-bold uppercase text-slate-500">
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

                  {/* Line Items */}
                  <div className="mt-5 space-y-3 text-sm">
                    <div className="flex items-center justify-between text-slate-700">
                      <span>
                        Base Room Price ({formatINR(breakdown.nightlyPrice)} ×{" "}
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

                    <div className="flex items-center justify-between text-emerald-700">
                      <span>Platform Hidden Fee</span>
                      <span className="inline-flex items-center gap-1.5 font-bold">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-[10px] uppercase">
                          Zero Fee
                        </span>
                        <span>{formatINR(breakdown.platformHiddenFee)}</span>
                      </span>
                    </div>

                    <div className="pt-3 border-t border-slate-300 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          Final Total
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Includes all taxes · For {searchFilters.guests}{" "}
                          {searchFilters.guests === 1 ? "guest" : "guests"}
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-[#071A3A]">
                        {formatINR(breakdown.totalAmount)}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleOpenCheckout}
                    disabled={isSelectedRoomSoldOut}
                    className={`mt-5 w-full py-3.5 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md ${
                      isSelectedRoomSoldOut
                        ? "bg-slate-200 text-slate-500 cursor-not-allowed shadow-none"
                        : "bg-[#C9972B] hover:bg-[#b58622] text-[#071A3A] shadow-[#C9972B]/25 cursor-pointer"
                    }`}
                  >
                    <Lock className="w-4 h-4" />
                    <span>
                      {isSelectedRoomSoldOut
                        ? "Selected Room Sold Out"
                        : "Book & Pay Securely"}
                    </span>
                  </button>

                  <p className="mt-3 text-center text-[11px] text-slate-500">
                    Instant confirmation · Free cancellation request inside My
                    Bookings
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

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
