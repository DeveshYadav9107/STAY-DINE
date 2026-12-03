"use client";

import React, { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
  Calendar,
  Video,
  ShieldCheck,
  ArrowUpRight,
  Clock,
  Menu,
  CheckCircle2,
} from "lucide-react";
import { useGavora } from "@/context/GavoraContext";
import { formatINR, formatDateRange } from "@/utils/formatters";
import {
  MiniSparkline,
  getInitials,
} from "@/components/dashboard/DashboardPrimitives";
import PartnerCharts from "@/components/partner/PartnerCharts";
import AvailabilityCalendarStrip from "@/components/partner/AvailabilityCalendarStrip";
import AddPropertyModal from "@/components/partner/AddPropertyModal";
import SafeImage from "@/components/SafeImage";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function PartnerDashboard() {
  const {
    properties,
    bookings,
    toggleRoomAvailability,
    updateRoomPrice,
    setIsAddPropertyOpen,
    setActiveRole,
  } = useGavora();

  const [activeTab, setActiveTab] = useState("overview");
  const [selectedPropertyFilter, setSelectedPropertyFilter] = useState("all");
  const [editingRoomKey, setEditingRoomKey] = useState(null);
  const [draftPrice, setDraftPrice] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const visibleProperties = useMemo(() => {
    if (selectedPropertyFilter === "all") return properties;
    return properties.filter((p) => p.id === selectedPropertyFilter);
  }, [properties, selectedPropertyFilter]);

  const selectedPropertyObj = useMemo(() => {
    if (selectedPropertyFilter === "all") return properties[0] || null;
    return (
      properties.find((p) => p.id === selectedPropertyFilter) ||
      properties[0] ||
      null
    );
  }, [properties, selectedPropertyFilter]);

  const scopedBookings = useMemo(() => {
    if (selectedPropertyFilter === "all") return bookings;
    return bookings.filter((b) => b.propertyId === selectedPropertyFilter);
  }, [bookings, selectedPropertyFilter]);

  const activeBookings = useMemo(
    () => scopedBookings.filter((b) => b.status !== "Cancelled & Refunded"),
    [scopedBookings]
  );

  const monthlyRevenue = useMemo(
    () => activeBookings.reduce((sum, b) => sum + b.partnerPayout, 0),
    [activeBookings]
  );

  const occupancyPct = useMemo(() => {
    const totalRooms = visibleProperties.reduce(
      (sum, p) => sum + p.rooms.length,
      0
    );
    const availableRooms = visibleProperties.reduce(
      (sum, p) =>
        sum +
        p.rooms.filter((r) => r.isAvailable && r.availableCount > 0).length,
      0
    );
    if (totalRooms === 0) return 78;
    const base = 78;
    const bonus = Math.min(12, Math.max(-8, activeBookings.length * 2 - (totalRooms - availableRooms) * 3));
    return Math.min(96, Math.max(54, base + bonus));
  }, [visibleProperties, activeBookings.length]);

  const trustScore = useMemo(() => {
    if (visibleProperties.length === 0) return "4.9";
    const avg =
      visibleProperties.reduce((sum, p) => sum + p.rating, 0) /
      visibleProperties.length;
    return avg.toFixed(1);
  }, [visibleProperties]);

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

  const navItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "rooms", label: "Rooms & Pricing", icon: BedDouble },
    { id: "calendar", label: "Calendar & Occupancy", icon: Calendar },
    { id: "bookings", label: "Bookings", icon: ClipboardList },
    { id: "media", label: "Media & Verification", icon: Video },
  ];

  const getBookingBadge = (status) => {
    if (status === "Confirmed") {
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    }
    if (status === "Cancellation Requested") {
      return "bg-amber-50 text-amber-700 border-amber-200";
    }
    return "bg-slate-100 text-slate-600 border-slate-200";
  };

  const getPropertyStatusBadge = (status) => {
    if (status === "approved") return "bg-emerald-50 text-emerald-700 border-emerald-200";
    if (status === "pending") return "bg-amber-50 text-amber-700 border-amber-200";
    return "bg-rose-50 text-rose-700 border-rose-200";
  };

  return (
    <div className="min-h-screen pt-10 bg-[#F6F8FB] flex flex-col lg:flex-row">
      {/* Left Executive Sidebar */}
      <aside className="lg:w-64 bg-[#071A3A] text-white shrink-0 border-r border-[#C9972B]/25 flex flex-col justify-between">
        <div>
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <div>
              <div className="font-serif-luxury text-2xl font-semibold tracking-[0.14em] text-[#F5E8C2] leading-none">
                GAVORA
              </div>
              <div className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#C9972B] mt-1">
                Host Pro Portal
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileNavOpen((p) => !p)}
              aria-label="Toggle partner navigation"
              className="lg:hidden p-2 rounded-lg bg-white/10 text-white"
            >
              {mobileNavOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>

          <nav
            className={`p-3 space-y-1 ${
              mobileNavOpen ? "block" : "hidden lg:block"
            }`}
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileNavOpen(false);
                  }}
                  className={`relative w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? "text-[#071A3A]"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="partner-nav-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-xl bg-[#C9972B]"
                    />
                  )}
                  <Icon className="relative z-10 w-4 h-4 shrink-0" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block p-4 m-3 rounded-2xl bg-[#041026]/80 border border-white/10 space-y-2.5">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9972B]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Live Customer Sync</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Price &amp; availability edits publish instantly to the GAVORA
            Customer Showcase.
          </p>
          <button
            type="button"
            onClick={() => setActiveRole("customer")}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5E8C2] hover:text-[#C9972B] cursor-pointer"
          >
            <span>Preview Live Site</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* Main Executive Workspace */}
      <main className="flex-1 min-w-0">
        {/* Top Header Bar */}
        <header className="bg-white border-b border-[#071A3A]/8 px-4 sm:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C9972B]">
                Hotel &amp; Sanctuary Partner Suite
              </span>
              <h1 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#071A3A]">
                Executive Revenue Console
              </h1>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#C9972B]/50 text-[#071A3A] text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C9972B]" />
              <span>GAVORA Verified Partner</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Property Selector */}
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#F6F8FB] border border-[#071A3A]/10">
              <Building2 className="w-4 h-4 text-[#C9972B]" />
              <select
                aria-label="Select partner property"
                value={selectedPropertyFilter}
                onChange={(e) => setSelectedPropertyFilter(e.target.value)}
                className="bg-transparent text-xs font-semibold text-[#071A3A] focus:outline-none cursor-pointer"
              >
                <option value="all">
                  All Portfolio Properties ({properties.length})
                </option>
                {properties.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setIsAddPropertyOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C9972B] hover:bg-[#D9AA40] text-[#071A3A] text-xs font-bold shadow-sm transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>+ List New Property</span>
            </button>
          </div>
        </header>

        {/* Tab Body */}
        <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-${selectedPropertyFilter}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="space-y-6"
            >
              {/* Top 4 Executive KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {/* KPI 1: Monthly Revenue */}
                <div className="bg-white rounded-2xl border border-[#071A3A]/8 p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-semibold text-slate-500">
                        Monthly Revenue
                      </span>
                      <div className="font-serif-luxury text-3xl font-semibold text-[#071A3A] tabular-nums mt-1.5">
                        {formatINR(monthlyRevenue)}
                      </div>
                    </div>
                    <MiniSparkline
                      id="partner-rev"
                      data={[48, 56, 54, 67, 74, 88, 96]}
                    />
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                      +18.4% vs last month
                    </span>
                  </div>
                </div>

                {/* KPI 2: Occupancy Rate */}
                <div className="bg-white rounded-2xl border border-[#071A3A]/8 p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      Occupancy Rate
                    </span>
                    <div className="w-8 h-8 rounded-xl bg-[#FAF6EE] border border-[#C9972B]/30 flex items-center justify-center">
                      <BedDouble className="w-4 h-4 text-[#071A3A]" />
                    </div>
                  </div>
                  <div className="font-serif-luxury text-3xl font-semibold text-[#071A3A] tabular-nums mt-1.5">
                    {occupancyPct}%
                  </div>
                  <div className="mt-3 space-y-1">
                    <div className="w-full h-2 rounded-full bg-[#F6F8FB] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#071A3A] to-[#C9972B] transition-all duration-500"
                        style={{ width: `${occupancyPct}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Strong Himalayan winter demand
                    </p>
                  </div>
                </div>

                {/* KPI 3: Active Bookings */}
                <div className="bg-white rounded-2xl border border-[#071A3A]/8 p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-semibold text-slate-500">
                        Active Bookings
                      </span>
                      <div className="font-serif-luxury text-3xl font-semibold text-[#071A3A] tabular-nums mt-1.5">
                        {activeBookings.length}
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-[#FAF6EE] border border-[#C9972B]/30 flex items-center justify-center">
                      <CalendarCheck className="w-4 h-4 text-[#071A3A]" />
                    </div>
                  </div>
                  <p className="mt-3 text-[11px] text-slate-500">
                    Synced live from Customer Website
                  </p>
                </div>

                {/* KPI 4: Guest Trust Score */}
                <div className="bg-white rounded-2xl border border-[#071A3A]/8 p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      Guest Trust Score
                    </span>
                    <div className="w-8 h-8 rounded-xl bg-[#FAF6EE] border border-[#C9972B]/30 flex items-center justify-center">
                      <Star className="w-4 h-4 fill-[#C9972B] text-[#C9972B]" />
                    </div>
                  </div>
                  <div className="font-serif-luxury text-3xl font-semibold text-[#071A3A] tabular-nums mt-1.5">
                    {trustScore} / 5.0
                  </div>
                  <p className="mt-3 text-[11px] font-semibold text-[#C9972B]">
                    Verified Video Boost: +34% bookings
                  </p>
                </div>
              </div>

              {/* Overview Charts Row */}
              {activeTab === "overview" && (
                <PartnerCharts
                  liveRevenueTotal={monthlyRevenue}
                  selectedProp={
                    selectedPropertyFilter === "all" ? null : selectedPropertyObj
                  }
                />
              )}

              {/* 14-Day Interactive Room Availability & Dynamic Pricing Strip */}
              {(activeTab === "overview" || activeTab === "calendar") && (
                <AvailabilityCalendarStrip
                  key={selectedPropertyObj?.id || "default"}
                  basePrice={selectedPropertyObj?.price || 12500}
                  propertyName={
                    selectedPropertyFilter === "all"
                      ? "All Portfolio Properties"
                      : selectedPropertyObj?.name
                  }
                />
              )}

              {/* Live Room & Inventory Management Table */}
              {(activeTab === "overview" || activeTab === "rooms") && (
                <section className="bg-white rounded-2xl border border-[#071A3A]/8 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                  <div className="px-6 py-4 border-b border-[#071A3A]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h2 className="font-serif-luxury text-xl font-semibold text-[#071A3A]">
                        Live Room &amp; Inventory Management
                      </h2>
                      <p className="text-xs text-slate-500">
                        Inline nightly rate edits and Sold Out toggles update the
                        Customer Website immediately.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsAddPropertyOpen(true)}
                      className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF6EE] hover:bg-[#F5E8C2] text-[#071A3A] text-xs font-bold border border-[#C9972B]/40 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 text-[#C9972B]" />
                      <span>List New Property</span>
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#F6F8FB] text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-[#071A3A]/8">
                          <th className="py-3 px-5">Property &amp; Status</th>
                          <th className="py-3 px-4">Room Category</th>
                          <th className="py-3 px-4">Units</th>
                          <th className="py-3 px-4">Nightly Rate (₹)</th>
                          <th className="py-3 px-5 text-right">
                            Availability Switch
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {visibleProperties.map((prop) =>
                          prop.rooms.map((room) => {
                            const rowKey = `${prop.id}-${room.id}`;
                            const isEditing = editingRoomKey === rowKey;
                            const isAvailable =
                              room.isAvailable && room.availableCount > 0;

                            return (
                              <tr
                                key={rowKey}
                                className="hover:bg-[#FAF6EE]/45 transition-colors"
                              >
                                <td className="py-3.5 px-5">
                                  <div className="font-semibold text-[#071A3A]">
                                    {prop.name}
                                  </div>
                                  <div className="flex items-center gap-2 mt-1">
                                    <span className="text-xs text-slate-500">
                                      {prop.location} · {prop.type}
                                    </span>
                                    <span
                                      className={`px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase ${getPropertyStatusBadge(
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

                                <td className="py-3.5 px-4 font-semibold tabular-nums text-[#071A3A]">
                                  {room.availableCount}
                                </td>

                                <td className="py-3.5 px-4 tabular-nums">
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
                                        className="w-24 px-2.5 py-1 rounded-lg border border-[#C9972B] text-sm font-bold text-[#071A3A] focus:outline-none tabular-nums"
                                      />
                                      <button
                                        type="button"
                                        onClick={() =>
                                          savePriceEdit(prop.id, room.id)
                                        }
                                        aria-label="Save tariff"
                                        className="p-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
                                      >
                                        <Check className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setEditingRoomKey(null)}
                                        aria-label="Cancel edit"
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
                                        type="button"
                                        onClick={() =>
                                          startPriceEdit(prop.id, room)
                                        }
                                        aria-label={`Edit nightly price for ${room.name}`}
                                        className="p-1 rounded-md text-slate-400 hover:text-[#C9972B] hover:bg-[#FAF6EE] transition-colors cursor-pointer"
                                      >
                                        <Pencil className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  )}
                                </td>

                                <td className="py-3.5 px-5 text-right">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      toggleRoomAvailability(prop.id, room.id)
                                    }
                                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                                      isAvailable
                                        ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                                        : "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100"
                                    }`}
                                  >
                                    <span
                                      className={`w-2 h-2 rounded-full ${
                                        isAvailable
                                          ? "bg-emerald-500"
                                          : "bg-rose-500"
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

              {/* Bookings Ledger */}
              {(activeTab === "overview" || activeTab === "bookings") && (
                <section className="bg-white rounded-2xl border border-[#071A3A]/8 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                  <div className="px-6 py-4 border-b border-[#071A3A]/8 flex items-center justify-between">
                    <div>
                      <h2 className="font-serif-luxury text-xl font-semibold text-[#071A3A]">
                        Partner Bookings Ledger
                      </h2>
                      <p className="text-xs text-slate-500">
                        Live reservations synced with Customer Experience
                        checkouts.
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-slate-500 tabular-nums">
                      {scopedBookings.length} Records
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#F6F8FB] text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-[#071A3A]/8">
                          <th className="py-3 px-5">Guest</th>
                          <th className="py-3 px-4">Sanctuary &amp; ID</th>
                          <th className="py-3 px-4">Check-in / Check-out</th>
                          <th className="py-3 px-4">Payment</th>
                          <th className="py-3 px-4">Partner Payout</th>
                          <th className="py-3 px-5 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {scopedBookings.map((b) => (
                          <tr
                            key={b.id}
                            className="hover:bg-[#FAF6EE]/45 transition-colors"
                          >
                            <td className="py-3.5 px-5">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-[#071A3A] text-[#F5E8C2] text-xs font-bold flex items-center justify-center shrink-0">
                                  {getInitials(b.guestName)}
                                </div>
                                <div>
                                  <div className="font-semibold text-[#071A3A]">
                                    {b.guestName}
                                  </div>
                                  <div className="text-[11px] text-slate-500">
                                    {b.guests} guests
                                  </div>
                                </div>
                              </div>
                            </td>

                            <td className="py-3.5 px-4">
                              <div className="font-medium text-[#071A3A]">
                                {b.propertyName}
                              </div>
                              <div className="text-xs text-slate-500">
                                <span className="font-mono text-[#C9972B] font-semibold">
                                  {b.id}
                                </span>{" "}
                                · {b.roomName}
                              </div>
                            </td>

                            <td className="py-3.5 px-4">
                              <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#FAF6EE] border border-[#071A3A]/8 text-xs font-semibold text-[#071A3A] tabular-nums">
                                {formatDateRange(b.checkIn, b.checkOut)}
                              </span>
                            </td>

                            <td className="py-3.5 px-4">
                              <span className="px-2.5 py-1 rounded-full bg-[#F6F8FB] border border-[#071A3A]/8 text-xs font-medium text-slate-700">
                                {b.paymentMethod}
                              </span>
                            </td>

                            <td className="py-3.5 px-4 tabular-nums">
                              <div className="font-bold text-[#071A3A]">
                                {formatINR(b.partnerPayout)}
                              </div>
                              <div className="text-[11px] text-slate-400">
                                Gross {formatINR(b.totalAmount)}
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

              {/* Media & Verification Tab */}
              {activeTab === "media" && (
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {visibleProperties.map((prop) => (
                    <div
                      key={prop.id}
                      className="bg-white rounded-2xl border border-[#071A3A]/8 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                    >
                      <div className="relative aspect-[16/10] bg-slate-100">
                        <SafeImage
                          src={prop.image}
                          alt={prop.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#071A3A]/85 text-[#F5E8C2] text-[10px] font-bold">
                          {prop.verifiedVideo
                            ? "4K Video Audited"
                            : "Photo Audit Only"}
                        </div>
                      </div>

                      <div className="p-5 space-y-3">
                        <div>
                          <h3 className="font-serif-luxury text-lg font-semibold text-[#071A3A]">
                            {prop.name}
                          </h3>
                          <p className="text-xs text-slate-500">
                            {prop.videoAuditor}
                          </p>
                        </div>

                        <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
                          <div className="flex items-center justify-between text-[#071A3A]">
                            <span>On-Site Photography</span>
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          </div>
                          <div className="flex items-center justify-between text-[#071A3A]">
                            <span>Walkthrough Video Tour</span>
                            <CheckCircle2
                              className={`w-4 h-4 ${
                                prop.verifiedVideo
                                  ? "text-emerald-600"
                                  : "text-amber-500"
                              }`}
                            />
                          </div>
                          <div className="flex items-center justify-between text-[#071A3A]">
                            <span>Zero Hidden Fee Pledge</span>
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </section>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <AddPropertyModal />
    </div>
  );
}
