"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Building2, CheckCircle2, Sparkles, Image as ImageIcon } from "lucide-react";
import { useGavora } from "@/context/GavoraContext";
import { DESTINATIONS, PROPERTY_TYPES, IMAGE_PRESETS } from "@/data/mockData";
import SafeImage from "@/components/SafeImage";

const PRESET_AMENITIES = [
  "Himalayan View",
  "Private Balcony",
  "Organic Dining",
  "High-Speed Fiber",
  "Spa & Wellness",
  "Bonfire Deck",
];

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function AddPropertyModal() {
  const { isAddPropertyOpen, setIsAddPropertyOpen, addPartnerProperty } =
    useGavora();

  const [name, setName] = useState("");
  const [location, setLocation] = useState("Rishikesh");
  const [type, setType] = useState("Resort");
  const [price, setPrice] = useState("10500");
  const [roomName, setRoomName] = useState("Himalayan Horizon Suite");
  const [availableCount, setAvailableCount] = useState("4");
  const [selectedPresetUrl, setSelectedPresetUrl] = useState(
    IMAGE_PRESETS[0].url
  );
  const [customImageUrl, setCustomImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState([
    "Himalayan View",
    "High-Speed Fiber",
    "Organic Dining",
  ]);
  const [customAmenity, setCustomAmenity] = useState("");
  const [verifiedVideo, setVerifiedVideo] = useState(true);

  const toggleAmenity = (item) => {
    setSelectedAmenities((prev) =>
      prev.includes(item) ? prev.filter((a) => a !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const combinedAmenities = [
      ...selectedAmenities,
      ...customAmenity
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    ];

    addPartnerProperty({
      name,
      location,
      type,
      price,
      roomName,
      availableCount,
      image: customImageUrl.trim() || selectedPresetUrl,
      description,
      amenities: combinedAmenities,
      verifiedVideo,
    });

    setName("");
    setDescription("");
    setCustomAmenity("");
    setCustomImageUrl("");
    setIsAddPropertyOpen(false);
  };

  const selectableLocations = DESTINATIONS.filter(
    (d) => d !== "All Uttarakhand"
  );
  const selectableTypes = PROPERTY_TYPES.filter((t) => t !== "All");

  return (
    <AnimatePresence>
      {isAddPropertyOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#041026]/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Onboard New Property"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-[#C9972B]/40 overflow-hidden my-auto"
          >
            <div className="bg-[#071A3A] text-white px-6 py-4 flex items-center justify-between border-b border-[#C9972B]/35">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#C9972B]/20 border border-[#C9972B]/50 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-[#C9972B]" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C9972B]">
                    Hotelier Onboarding
                  </span>
                  <h2 className="font-serif-luxury text-2xl font-semibold text-[#F5E8C2]">
                    Onboard New Property
                  </h2>
                </div>
              </div>

              <button
                onClick={() => setIsAddPropertyOpen(false)}
                aria-label="Close modal"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-6 space-y-4 max-h-[82vh] overflow-y-auto"
            >
              <div className="bg-[#FAF6EE] border border-[#C9972B]/35 rounded-2xl px-4 py-3 text-xs text-[#071A3A] flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#C9972B] shrink-0" />
                <span>
                  Submissions enter <strong>Pending Approvals</strong> inside{" "}
                  <strong>Admin HQ (GAVORA)</strong> for instant live review.
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Property Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Himalayan Crest Sanctuary"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#071A3A]/15 text-sm text-[#071A3A] focus:outline-none focus:border-[#C9972B]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Uttarakhand Destination
                  </label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#071A3A]/15 text-sm text-[#071A3A] bg-white focus:outline-none focus:border-[#C9972B]"
                  >
                    {selectableLocations.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Category
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#071A3A]/15 text-sm text-[#071A3A] bg-white focus:outline-none focus:border-[#C9972B]"
                  >
                    {selectableTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Nightly Rate (INR ₹) *
                  </label>
                  <input
                    type="number"
                    min="1000"
                    step="100"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#071A3A]/15 text-sm font-semibold text-[#071A3A] focus:outline-none focus:border-[#C9972B]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Room Tier &amp; Units
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={roomName}
                      onChange={(e) => setRoomName(e.target.value)}
                      className="flex-1 min-w-0 px-3 py-2.5 rounded-xl border border-[#071A3A]/15 text-sm text-[#071A3A] focus:outline-none focus:border-[#C9972B]"
                    />
                    <input
                      type="number"
                      min="1"
                      max="50"
                      value={availableCount}
                      onChange={(e) => setAvailableCount(e.target.value)}
                      aria-label="Room count"
                      className="w-16 px-2.5 py-2.5 rounded-xl border border-[#071A3A]/15 text-sm text-center font-semibold text-[#071A3A]"
                    />
                  </div>
                </div>

                {/* Image URL Preset Selector */}
                <div className="sm:col-span-2">
                  <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                    <ImageIcon className="w-3.5 h-3.5 text-[#C9972B]" />
                    <span>Photography Preset Selector</span>
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-2.5">
                    {IMAGE_PRESETS.map((preset) => {
                      const active =
                        selectedPresetUrl === preset.url && !customImageUrl;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => {
                            setSelectedPresetUrl(preset.url);
                            setCustomImageUrl("");
                          }}
                          title={preset.label}
                          className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                            active
                              ? "border-[#C9972B] ring-2 ring-[#C9972B]/30"
                              : "border-transparent opacity-75 hover:opacity-100"
                          }`}
                        >
                          <SafeImage
                            src={preset.url}
                            alt={preset.label}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                  <input
                    type="url"
                    value={customImageUrl}
                    onChange={(e) => setCustomImageUrl(e.target.value)}
                    placeholder="Or paste custom high-resolution image URL (optional)"
                    className="w-full px-3.5 py-2 rounded-xl border border-[#071A3A]/15 text-xs text-[#071A3A] focus:outline-none focus:border-[#C9972B]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Editorial Description *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe mountain views, architectural character, and honest hospitality highlights..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#071A3A]/15 text-sm text-[#071A3A] focus:outline-none focus:border-[#C9972B]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Amenities
                  </label>
                  <div className="flex flex-wrap gap-2 mb-2.5">
                    {PRESET_AMENITIES.map((amenity) => {
                      const active = selectedAmenities.includes(amenity);
                      return (
                        <button
                          key={amenity}
                          type="button"
                          onClick={() => toggleAmenity(amenity)}
                          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                            active
                              ? "bg-[#071A3A] text-[#F5E8C2] border-[#071A3A]"
                              : "bg-[#FAF6EE] text-slate-600 border-[#071A3A]/10 hover:border-[#C9972B]"
                          }`}
                        >
                          {active && (
                            <CheckCircle2 className="w-3 h-3 text-[#C9972B]" />
                          )}
                          <span>{amenity}</span>
                        </button>
                      );
                    })}
                  </div>
                  <input
                    type="text"
                    value={customAmenity}
                    onChange={(e) => setCustomAmenity(e.target.value)}
                    placeholder="Additional amenities (comma-separated, optional)"
                    className="w-full px-3.5 py-2 rounded-xl border border-[#071A3A]/15 text-xs text-[#071A3A] focus:outline-none focus:border-[#C9972B]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="flex items-center gap-2.5 text-xs font-semibold text-[#071A3A] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={verifiedVideo}
                      onChange={(e) => setVerifiedVideo(e.target.checked)}
                      className="w-4 h-4 accent-[#071A3A]"
                    />
                    <span>
                      Include unedited walkthrough video for GAVORA Verification
                    </span>
                  </label>
                </div>
              </div>

              <div className="pt-3 border-t border-[#071A3A]/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddPropertyOpen(false)}
                  className="px-4 py-2.5 rounded-full border border-[#071A3A]/15 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#C9972B] hover:bg-[#D9AA40] text-[#071A3A] text-xs font-bold shadow-md transition-colors cursor-pointer"
                >
                  Submit for GAVORA Approval
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
