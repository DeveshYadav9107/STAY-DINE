"use client";

import React, { useState } from "react";
import { X, Building2, CheckCircle2, Sparkles } from "lucide-react";
import { useGavora } from "@/context/GavoraContext";
import { DESTINATIONS, PROPERTY_TYPES } from "@/data/mockData";

const PRESET_AMENITIES = [
  "Himalayan View",
  "Private Balcony",
  "Organic Dining",
  "High-Speed Wi-Fi",
  "Spa & Wellness",
  "Bonfire Deck",
];

export default function AddPropertyModal() {
  const { isAddPropertyOpen, setIsAddPropertyOpen, addPartnerProperty } =
    useGavora();

  const [name, setName] = useState("");
  const [location, setLocation] = useState("Rishikesh");
  const [type, setType] = useState("Resort");
  const [price, setPrice] = useState("8500");
  const [roomName, setRoomName] = useState("Himalayan Horizon Suite");
  const [availableCount, setAvailableCount] = useState("4");
  const [description, setDescription] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState([
    "Himalayan View",
    "High-Speed Wi-Fi",
    "Organic Dining",
  ]);
  const [customAmenity, setCustomAmenity] = useState("");
  const [verifiedVideo, setVerifiedVideo] = useState(true);

  if (!isAddPropertyOpen) return null;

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
      description,
      amenities: combinedAmenities,
      verifiedVideo,
    });

    // Reset and close
    setName("");
    setDescription("");
    setCustomAmenity("");
    setIsAddPropertyOpen(false);
  };

  const selectableLocations = DESTINATIONS.filter(
    (d) => d !== "All Uttarakhand"
  );
  const selectableTypes = PROPERTY_TYPES.filter((t) => t !== "All");

  return (
    <div
      className="fixed inset-0 z-50 bg-[#071A3A]/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Submit New Property to GAVORA"
    >
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-[#C9972B]/50 overflow-hidden my-auto">
        <div className="bg-[#071A3A] text-white px-6 py-4 flex items-center justify-between border-b border-[#C9972B]/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#C9972B]/20 border border-[#C9972B]/50 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-[#C9972B]" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9972B]">
                Partner Onboarding
              </span>
              <h2 className="font-serif-luxury text-xl font-semibold text-white">
                Add New Uttarakhand Property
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

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="bg-[#F5E8C2]/45 border border-[#C9972B]/40 rounded-xl px-4 py-3 text-xs text-[#071A3A] flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-[#C9972B] shrink-0" />
            <span>
              New listings enter <strong>Pending Approval</strong> in{" "}
              <strong>Admin Panel (GAVORA HQ)</strong> for instant trust audit.
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Property Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Ganga Mist Luxury Retreat"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-[#071A3A] focus:outline-none focus:border-[#C9972B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Destination (Uttarakhand)
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-[#071A3A] bg-white focus:outline-none focus:border-[#C9972B]"
              >
                {selectableLocations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Property Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-[#071A3A] bg-white focus:outline-none focus:border-[#C9972B]"
              >
                {selectableTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Base Nightly Tariff (INR ₹) *
              </label>
              <input
                type="number"
                min="1000"
                step="100"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-[#071A3A] focus:outline-none focus:border-[#C9972B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Signature Room Name &amp; Units
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={roomName}
                  onChange={(e) => setRoomName(e.target.value)}
                  className="flex-1 min-w-0 px-3 py-2.5 rounded-xl border border-slate-300 text-sm text-[#071A3A] focus:outline-none focus:border-[#C9972B]"
                />
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={availableCount}
                  onChange={(e) => setAvailableCount(e.target.value)}
                  aria-label="Room units count"
                  className="w-16 px-2.5 py-2.5 rounded-xl border border-slate-300 text-sm text-center font-semibold text-[#071A3A]"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Property Description *
              </label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the setting, mountain/river views, culinary offerings, and transparent stay highlights..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-[#071A3A] focus:outline-none focus:border-[#C9972B]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Key Amenities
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
                          : "bg-[#F8FAFC] text-slate-600 border-slate-200 hover:border-[#C9972B]"
                      }`}
                    >
                      {active && <CheckCircle2 className="w-3 h-3 text-[#C9972B]" />}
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
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-[#071A3A] focus:outline-none focus:border-[#C9972B]"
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
                  Attach unedited property walkthrough video for GAVORA Gold
                  Verification Badge
                </span>
              </label>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsAddPropertyOpen(false)}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#C9972B] hover:bg-[#b58622] text-[#071A3A] text-xs sm:text-sm font-bold shadow-md transition-colors cursor-pointer"
            >
              Submit for GAVORA Approval
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
