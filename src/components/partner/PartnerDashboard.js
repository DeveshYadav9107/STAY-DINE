"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  IndianRupee,
  CalendarCheck,
  BedDouble,
  Star,
  Plus,
  Pencil,
  Check,
  X,
  LayoutDashboard,
  ClipboardList,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { useGavora } from "@/context/GavoraContext";
import { formatINR, formatDateRange } from "@/utils/formatters";
import AddPropertyModal from "@/components/partner/AddPropertyModal";

export default function PartnerDashboard() {
  const {
    properties,
    bookings,
    toggleRoomAvailability,
    updateRoomPrice,
    setIsAddPropertyOpen,
    setActiveRole,
  } = useGavora();

  const [activeTab, setActiveTab] = useState("overview"); // "overview" | "inventory" | "bookings"
  const [editingRoomKey, setEditingRoomKey] = useState(null);
  const [draftPrice, setDraftPrice] = useState("");

  const activeBookings = useMemo(
    () => bookings.filter((b) => b.status !== "Cancelled & Refunded"),
    [bookings]
  );

  const totalEarnings = useMemo(
    () => activeBookings.reduce((sum, b) => sum + b.partnerPayout, 0),
    [activeBookings]
  );

  const confirmedBookingsCount = useMemo(
    () => bookings.filter((b) => b.status === "Confirmed").length,
    [bookings]
  );

  const approvedProps = useMemo(
    () => properties.filter((p) => p.status === "approved"),
    [properties]
  );

  const activeInventoryCount = useMemo(
    () =>
      approvedProps.reduce(
        (sum, p) =>
          sum +
          p.rooms.reduce(
            (rSum, rm) => rSum + (rm.isAvailable ? rm.availableCount : 0),
            0
          ),
        0
      ),
    [approvedProps]
  );

  const trustScore = useMemo(() => {
    if (approvedProps.length === 0) return "4.9";
    const avg =
      approvedProps.reduce((sum, p) => sum + p.rating, 0) / approvedProps.length;
    return avg.toFixed(1);
  }, [approvedProps]);

  const startPriceEdit = (propertyId, room) => {
    setEditingRoomKey(`${propertyId}-${room.id}`);
    setDraftPrice(String(room.price));
  };

  const savePriceEdit = (propertyId, roomId) => {
    if (draftPrice && Number(draftPrice) >= 500) {
      updateRoomPrice(propertyId, roomId, Number(draftPrice));
    }
    setEditingRoomKey(null);
  };

  const getBookingBadge = (status) => {
    if (status === "Confirmed") {
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    }
    if (status === "Cancellation Requested") {
      return "bg-amber-100 text-amber-800 border-amber-200";
    }
    return "bg-slate-100 text-slate-600 border-slate-200";
  };

  const getPropertyStatusBadge = (status) => {
    if (status === "approved") return "bg-emerald-100 text-emerald-800";
    if (status === "pending") return "bg-amber-100 text-amber-800";
    return "bg-rose-100 text-rose-800";
  };

  return (
    <div className="min-h-screen pt-10 bg-[#F8FAFC] flex flex-col lg:flex-row">
      {/* Executive Navy Sidebar */}
      <aside className="lg:w-64 bg-[#071A3A] text-white shrink-0 border-r border-[#C9972B]/25">
        <div className="p-5 border-b border-white/10 flex items-center justify-between lg:block">
          <div>
            <div className="font-serif-luxury text-2xl font-semibold tracking-[0.14em] text-[#F5E8C2] leading-none">
              GAVORA
            </div>
            <div className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#C9972B] mt-1">
              Partner Portal
            </div>
          </div>

          <button
            onClick={() => setIsAddPropertyOpen(true)}
            className="lg:hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#C9972B] text-[#071A3A] text-xs font-bold"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Onboard</span>
          </button>
        </div>

        <nav className="p-3 flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar">
          {[
            { id: "overview", label: "Overview", icon: LayoutDashboard },
            { id: "inventory", label: "Room & Pricing", icon: BedDouble },
            { id: "bookings", label: "Bookings Ledger", icon: ClipboardList },
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${active
                    ? "text-[#071A3A]"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
              >
                {active && (
                  <motion.span
                    layoutId="partner-sidebar-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-xl bg-[#C9972B]"
                  />
                )}
                <Icon className="relative z-10 w-4 h-4 shrink-0" />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:block p-4 m-3 mt-6 rounded-2xl bg-white/5 border border-white/10 space-y-2.5">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9972B]">
            Real-Time Inventory Sync
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Price changes and Sold Out toggles update the Customer Showcase and
            Hero cards instantaneously.
          </p>
          <button
            onClick={() => setActiveRole("customer")}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5E8C2] hover:text-[#C9972B] cursor-pointer"
          >
            <span>Open Customer View</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* Crisp SaaS Workspace */}
      <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C9972B]">
              Hotelier Operations
            </span>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#071A3A] mt-0.5">
              Partner Portfolio &amp; Revenue
            </h1>
          </div>

          <button
            onClick={() => setIsAddPropertyOpen(true)}
            className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#071A3A] hover:bg-[#0F2B5B] text-[#F5E8C2] text-xs font-semibold border border-[#C9972B]/50 shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#C9972B]" />
            <span>Onboard New Property</span>
          </button>
        </div>

        {/* 4 Minimal KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-[#071A3A]/10 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Total Earnings
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#FAF6EE] border border-[#C9972B]/30 flex items-center justify-center">
                <IndianRupee className="w-4 h-4 text-[#071A3A]" />
              </div>
            </div>
            <div className="mt-3 text-2xl font-bold text-[#071A3A]">
              {formatINR(totalEarnings)}
            </div>
            <p className="text-[11px] text-emerald-700 font-medium mt-1">
              Net 88% hotelier payout
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#071A3A]/10 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Confirmed Bookings
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#FAF6EE] border border-[#C9972B]/30 flex items-center justify-center">
                <CalendarCheck className="w-4 h-4 text-[#071A3A]" />
              </div>
            </div>
            <div className="mt-3 text-2xl font-bold text-[#071A3A]">
              {confirmedBookingsCount}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              {activeBookings.length} total active stays
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#071A3A]/10 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Active Room Inventory
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#FAF6EE] border border-[#C9972B]/30 flex items-center justify-center">
                <BedDouble className="w-4 h-4 text-[#071A3A]" />
              </div>
            </div>
            <div className="mt-3 text-2xl font-bold text-[#071A3A]">
              {activeInventoryCount} Suites
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Across {approvedProps.length} live properties
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#071A3A]/10 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Guest Trust Score
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#FAF6EE] border border-[#C9972B]/30 flex items-center justify-center">
                <Star className="w-4 h-4 fill-[#C9972B] text-[#C9972B]" />
              </div>
            </div>
            <div className="mt-3 text-2xl font-bold text-[#071A3A]">
              {trustScore} / 5
            </div>
            <p className="text-[11px] text-[#C9972B] font-semibold mt-1">
              Verified Video Gold Tier
            </p>
          </div>
        </div>

        {/* Live Room & Pricing Control */}
        {(activeTab === "overview" || activeTab === "inventory") && (
          <section className="bg-white rounded-2xl border border-[#071A3A]/10 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-[#071A3A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-serif-luxury text-xl font-semibold text-[#071A3A]">
                  Live Room &amp; Pricing Control
                </h2>
                <p className="text-xs text-slate-500">
                  Edit nightly rates inline or toggle Available / Sold Out to
                  update the Customer Website instantly.
                </p>
              </div>
              <button
                onClick={() => setIsAddPropertyOpen(true)}
                className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF6EE] hover:bg-[#F5E8C2] text-[#071A3A] text-xs font-bold border border-[#C9972B]/45 cursor-pointer"
              >
                <Building2 className="w-3.5 h-3.5 text-[#C9972B]" />
                <span>Add Property</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-[#071A3A]/10">
                    <th className="py-3 px-5">Property &amp; Status</th>
                    <th className="py-3 px-4">Room / Table Tier</th>
                    <th className="py-3 px-4">Units</th>
                    <th className="py-3 px-4">Nightly Rate (₹)</th>
                    <th className="py-3 px-5 text-right">Status Toggle</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {properties.map((prop) =>
                    prop.rooms.map((room) => {
                      const rowKey = `${prop.id}-${room.id}`;
                      const isEditing = editingRoomKey === rowKey;
                      const isAvailable =
                        room.isAvailable && room.availableCount > 0;

                      return (
                        <tr
                          key={rowKey}
                          className="hover:bg-[#FAF6EE]/40 transition-colors"
                        >
                          <td className="py-3.5 px-5">
                            <div className="font-semibold text-[#071A3A]">
                              {prop.name}
                            </div>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-xs text-slate-500">
                                {prop.location} · {prop.type}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${getPropertyStatusBadge(
                                  prop.status
                                )}`}
                              >
                                {prop.status === "pending" ? (
                                  <span className="inline-flex items-center gap-1">
                                    <Clock className="w-2.5 h-2.5" />
                                    Pending Approval
                                  </span>
                                ) : (
                                  prop.status
                                )}
                              </span>
                            </div>
                          </td>

                          <td className="py-3.5 px-4">
                            <div className="font-medium text-slate-800">
                              {room.name}
                            </div>
                            <div className="text-xs text-slate-500">
                              {room.size}
                            </div>
                          </td>

                          <td className="py-3.5 px-4 font-semibold text-[#071A3A]">
                            {room.availableCount}
                          </td>

                          <td className="py-3.5 px-4">
                            {isEditing ? (
                              <div className="inline-flex items-center gap-1.5">
                                <input
                                  type="number"
                                  min="500"
                                  step="100"
                                  value={draftPrice}
                                  onChange={(e) =>
                                    setDraftPrice(e.target.value)
                                  }
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                      savePriceEdit(prop.id, room.id);
                                    }
                                    if (e.key === "Escape") {
                                      setEditingRoomKey(null);
                                    }
                                  }}
                                  autoFocus
                                  className="w-24 px-2.5 py-1 rounded-lg border border-[#C9972B] text-sm font-bold text-[#071A3A] focus:outline-none"
                                />
                                <button
                                  onClick={() =>
                                    savePriceEdit(prop.id, room.id)
                                  }
                                  aria-label="Save nightly rate"
                                  className="p-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => setEditingRoomKey(null)}
                                  aria-label="Cancel rate edit"
                                  className="p-1.5 rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 cursor-pointer"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ) : (
                              <div className="inline-flex items-center gap-2">
                                <span className="font-bold text-[#071A3A]">
                                  {formatINR(room.price)}
                                </span>
                                <button
                                  onClick={() => startPriceEdit(prop.id, room)}
                                  aria-label={`Edit rate for ${room.name}`}
                                  className="p-1 rounded-md text-slate-400 hover:text-[#C9972B] hover:bg-[#FAF6EE] transition-colors cursor-pointer"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )}
                          </td>

                          <td className="py-3.5 px-5 text-right">
                            <button
                              onClick={() =>
                                toggleRoomAvailability(prop.id, room.id)
                              }
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${isAvailable
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100"
                                  : "bg-rose-50 text-rose-700 border-rose-300 hover:bg-rose-100"
                                }`}
                            >
                              <span
                                className={`w-2 h-2 rounded-full ${isAvailable ? "bg-emerald-500" : "bg-rose-500"
                                  }`}
                              />
                              <span>
                                {isAvailable ? "Available" : "Sold Out"}
                              </span>
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Live Bookings Ledger */}
        {(activeTab === "overview" || activeTab === "bookings") && (
          <section className="bg-white rounded-2xl border border-[#071A3A]/10 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-[#071A3A]/10">
              <h2 className="font-serif-luxury text-xl font-semibold text-[#071A3A]">
                Live Bookings Ledger
              </h2>
              <p className="text-xs text-slate-500">
                Includes new reservations placed live on the Customer Website.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-[#071A3A]/10">
                    <th className="py-3 px-5">Booking ID</th>
                    <th className="py-3 px-4">Guest</th>
                    <th className="py-3 px-4">Sanctuary &amp; Tier</th>
                    <th className="py-3 px-4">Stay Dates</th>
                    <th className="py-3 px-4">Net Payout (88%)</th>
                    <th className="py-3 px-5 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {bookings.map((b) => (
                    <tr
                      key={b.id}
                      className="hover:bg-[#FAF6EE]/40 transition-colors"
                    >
                      <td className="py-3.5 px-5 font-mono text-xs font-bold text-[#C9972B]">
                        {b.id}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-[#071A3A]">
                          {b.guestName}
                        </div>
                        <div className="text-xs text-slate-500">
                          {b.guests} guests · {b.paymentMethod}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-slate-800">
                          {b.propertyName}
                        </div>
                        <div className="text-xs text-slate-500">
                          {b.roomName}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-700">
                        <div>{formatDateRange(b.checkIn, b.checkOut)}</div>
                        <div className="text-slate-500">
                          {b.nights} {b.nights === 1 ? "night" : "nights"}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-[#071A3A]">
                          {formatINR(b.partnerPayout)}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Gross: {formatINR(b.totalAmount)}
                        </div>
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full border text-[11px] font-bold ${getBookingBadge(
                            b.status
                          )}`}
                        >
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      <AddPropertyModal />
    </div>
  );
}
