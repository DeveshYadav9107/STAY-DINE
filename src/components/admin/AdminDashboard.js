"use client";

import React, { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ShieldCheck,
  TrendingUp,
  Percent,
  Building2,
  Clock,
  CheckCircle2,
  XCircle,
  BarChart3,
  FileSpreadsheet,
  Video,
  MapPin,
  ArrowUpRight,
  Search,
  Activity,
  Menu,
  X,
  FileCheck2,
  BadgeIndianRupee,
} from "lucide-react";
import { useGavora } from "@/context/GavoraContext";
import { formatINR } from "@/utils/formatters";
import {
  MiniSparkline,
  getInitials,
} from "@/components/dashboard/DashboardPrimitives";
import {
  GmvCommissionChart,
  CategoryDonutChart,
  DestinationDemandChart,
} from "@/components/admin/AdminCharts";
import SafeImage from "@/components/SafeImage";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function AdminDashboard() {
  const {
    properties,
    approvedProperties,
    pendingProperties,
    bookings,
    approveProperty,
    rejectProperty,
    resolveCancellation,
    setActiveRole,
  } = useGavora();

  const [activeSection, setActiveSection] = useState("overview");
  const [ledgerFilter, setLedgerFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const activeBookings = useMemo(
    () => bookings.filter((b) => b.status !== "Cancelled & Refunded"),
    [bookings]
  );

  const totalGMV = useMemo(
    () => activeBookings.reduce((sum, b) => sum + b.totalAmount, 0),
    [activeBookings]
  );

  const totalCommission = useMemo(
    () => activeBookings.reduce((sum, b) => sum + b.gavoraCommission, 0),
    [activeBookings]
  );

  const cancellationRequestsCount = useMemo(
    () =>
      bookings.filter((b) => b.status === "Cancellation Requested").length,
    [bookings]
  );

  // Live Platform Activity Stream derived reactively from bookings & properties
  const activityStream = useMemo(() => {
    const events = [];

    bookings.forEach((b) => {
      if (b.createdAt === "Just now") {
        events.push({
          id: `act-new-${b.id}`,
          title: `New booking confirmed via ${b.paymentMethod}`,
          detail: `${b.propertyName} (${b.location}) · ${formatINR(b.totalAmount)}`,
          time: "Just now",
          dotClass: "bg-emerald-500",
          priority: 0,
        });
      } else if (b.status === "Cancellation Requested") {
        events.push({
          id: `act-cancel-${b.id}`,
          title: `Cancellation requested by ${b.guestName}`,
          detail: `${b.id} · ${b.propertyName}`,
          time: b.createdAt,
          dotClass: "bg-amber-500",
          priority: 1,
        });
      } else if (b.status === "Cancelled & Refunded") {
        events.push({
          id: `act-refund-${b.id}`,
          title: `Refund settled for ${b.id}`,
          detail: `${formatINR(b.totalAmount)} returned & inventory restored`,
          time: "Updated",
          dotClass: "bg-slate-400",
          priority: 1,
        });
      } else {
        events.push({
          id: `act-bk-${b.id}`,
          title: `Booking verified (${b.id})`,
          detail: `${b.guestName} · ${b.propertyName}`,
          time: b.createdAt,
          dotClass: "bg-emerald-500",
          priority: 2,
        });
      }
    });

    properties.forEach((p) => {
      if (p.status === "pending") {
        events.push({
          id: `act-pend-${p.id}`,
          title: `New ${p.type.toLowerCase()} submitted for verification`,
          detail: `${p.name} · ${p.location}`,
          time: p.submittedAt,
          dotClass: "bg-[#C9972B]",
          priority: p.submittedAt === "Just now" ? 0 : 1,
        });
      } else if (p.videoAuditor?.includes("Live")) {
        events.push({
          id: `act-appr-${p.id}`,
          title: `Property approved & published live`,
          detail: `${p.name} (${p.location})`,
          time: "Just now",
          dotClass: "bg-emerald-500",
          priority: 0,
        });
      }
    });

    return events.sort((a, b) => a.priority - b.priority).slice(0, 7);
  }, [bookings, properties]);

  const filteredLedgerBookings = useMemo(() => {
    return bookings.filter((b) => {
      if (ledgerFilter === "Confirmed" && b.status !== "Confirmed") return false;
      if (
        ledgerFilter === "Cancellation Requested" &&
        b.status !== "Cancellation Requested"
      ) {
        return false;
      }
      if (
        ledgerFilter === "Refunded" &&
        b.status !== "Cancelled & Refunded"
      ) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          b.id.toLowerCase().includes(q) ||
          b.propertyName.toLowerCase().includes(q) ||
          b.location.toLowerCase().includes(q) ||
          b.guestName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [bookings, ledgerFilter, searchQuery]);

  const navItems = [
    { id: "overview", label: "Executive Overview", icon: ShieldCheck },
    {
      id: "approvals",
      label: "Approval Queue",
      icon: Clock,
      badge: pendingProperties.length,
      pulse: pendingProperties.length > 0,
    },
    {
      id: "ledger",
      label: "Bookings & Commissions",
      icon: FileSpreadsheet,
      badge: cancellationRequestsCount,
    },
    { id: "partners", label: "Partners & Properties", icon: Building2 },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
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

  const getPayoutStatus = (status) => {
    if (status === "Cancelled & Refunded") {
      return {
        label: "Refunded",
        cls: "bg-slate-100 text-slate-600",
      };
    }
    if (status === "Cancellation Requested") {
      return {
        label: "On Hold",
        cls: "bg-amber-50 text-amber-700",
      };
    }
    return {
      label: "Settled",
      cls: "bg-emerald-50 text-emerald-700",
    };
  };

  return (
    <div className="min-h-screen pt-10 bg-[#F6F8FB] flex flex-col lg:flex-row">
      {/* Executive Dark Navy Sidebar */}
      <aside className="lg:w-64 bg-[#041026] text-white shrink-0 border-r border-[#C9972B]/25 flex flex-col justify-between">
        <div>
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <div>
              <div className="font-serif-luxury text-2xl font-semibold tracking-[0.14em] text-[#F5E8C2] leading-none">
                GAVORA HQ
              </div>
              <div className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#C9972B] mt-1">
                Founder Control Panel
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileNavOpen((p) => !p)}
              aria-label="Toggle admin navigation"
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
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileNavOpen(false);
                  }}
                  className={`relative w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? "text-[#071A3A]"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="admin-nav-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-xl bg-[#C9972B]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge > 0 && (
                    <span
                      className={`relative z-10 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                        active
                          ? "bg-[#041026] text-[#F5E8C2]"
                          : "bg-[#C9972B] text-[#041026]"
                      }`}
                    >
                      {item.pulse && !active && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#041026] animate-ping" />
                      )}
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block p-4 m-3 rounded-2xl bg-[#071A3A]/85 border border-white/10 space-y-2.5">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9972B]">
            Trust Audit Engine
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Approving listings publishes them straight into the Customer
            Curated Collection.
          </p>
          <button
            type="button"
            onClick={() => setActiveRole("customer")}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5E8C2] hover:text-[#C9972B] cursor-pointer"
          >
            <span>Open Customer View</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* Main Executive Analytics Workspace */}
      <main className="flex-1 min-w-0">
        {/* Top Executive Bar */}
        <header className="bg-white border-b border-[#071A3A]/8 px-4 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C9972B]">
              GAVORA Marketplace Intelligence
            </span>
            <h1 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#071A3A]">
              Founder &amp; Operations HQ
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FAF6EE] border border-[#C9972B]/40 text-xs font-semibold text-[#071A3A]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Uttarakhand Network Live</span>
            </div>
          </div>
        </header>

        <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="space-y-6"
            >
              {/* Top 4 Executive Platform KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {/* KPI 1: GMV */}
                <div className="bg-white rounded-2xl border border-[#071A3A]/8 p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-semibold text-slate-500">
                        Gross Booking Volume
                      </span>
                      <div className="font-serif-luxury text-3xl font-semibold text-[#071A3A] tabular-nums mt-1.5">
                        {formatINR(totalGMV)}
                      </div>
                    </div>
                    <MiniSparkline
                      id="admin-gmv"
                      stroke="#071A3A"
                      data={[42, 51, 58, 66, 79, 88, 98]}
                    />
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                      <TrendingUp className="w-3 h-3" />
                      +24.8%
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {activeBookings.length} live stays
                    </span>
                  </div>
                </div>

                {/* KPI 2: Net Commission (12%) */}
                <div className="bg-white rounded-2xl border border-[#071A3A]/8 p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-semibold text-slate-500">
                        GAVORA Net Commission (12%)
                      </span>
                      <div className="font-serif-luxury text-3xl font-semibold text-[#C9972B] tabular-nums mt-1.5">
                        {formatINR(totalCommission)}
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-[#FAF6EE] border border-[#C9972B]/35 flex items-center justify-center">
                      <Percent className="w-4 h-4 text-[#C9972B]" />
                    </div>
                  </div>
                  <p className="mt-3 text-[11px] text-slate-500">
                    Escrow take rate · ₹0 guest surcharge
                  </p>
                </div>

                {/* KPI 3: Live Verified Properties */}
                <div className="bg-white rounded-2xl border border-[#071A3A]/8 p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      Live Verified Properties
                    </span>
                    <div className="w-8 h-8 rounded-xl bg-[#FAF6EE] border border-[#C9972B]/35 flex items-center justify-center">
                      <Building2 className="w-4 h-4 text-[#071A3A]" />
                    </div>
                  </div>
                  <div className="font-serif-luxury text-3xl font-semibold text-[#071A3A] tabular-nums mt-1.5">
                    {approvedProperties.length}
                  </div>
                  <p className="mt-3 text-[11px] text-emerald-700 font-medium">
                    Active across Uttarakhand
                  </p>
                </div>

                {/* KPI 4: Pending Approvals / Action Items */}
                <div className="bg-white rounded-2xl border border-[#C9972B]/45 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      Pending Approvals
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F5E8C2] text-[#071A3A] text-[10px] font-bold uppercase">
                      {pendingProperties.length + cancellationRequestsCount}{" "}
                      Actions
                    </span>
                  </div>
                  <div className="font-serif-luxury text-3xl font-semibold text-[#071A3A] tabular-nums mt-1.5">
                    {pendingProperties.length}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSection("approvals")}
                    className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[#C9972B] hover:text-[#071A3A] transition-colors cursor-pointer"
                  >
                    <span>Jump to Approval Queue</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Primary Analytics Row (7 cols + 5 cols) */}
              {(activeSection === "overview" || activeSection === "analytics") && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-7">
                    <GmvCommissionChart
                      totalGMV={totalGMV}
                      totalCommission={totalCommission}
                    />
                  </div>
                  <div className="lg:col-span-5">
                    <CategoryDonutChart
                      properties={properties}
                      activeBookings={activeBookings}
                    />
                  </div>
                </div>
              )}

              {/* Secondary Insights Row (7 cols + 5 cols) */}
              {(activeSection === "overview" || activeSection === "analytics") && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-7">
                    <DestinationDemandChart activeBookings={activeBookings} />
                  </div>

                  {/* Live Platform Activity Stream */}
                  <div className="lg:col-span-5 bg-white rounded-2xl border border-[#071A3A]/8 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9972B]">
                          Real-Time Audit Log
                        </span>
                        <h2 className="font-serif-luxury text-xl sm:text-2xl font-semibold text-[#071A3A] mt-0.5">
                          Live Platform Activity
                        </h2>
                      </div>
                      <Activity className="w-4 h-4 text-[#C9972B]" />
                    </div>

                    <div className="flex-1 space-y-3 overflow-y-auto max-h-[285px] pr-1">
                      {activityStream.map((ev) => (
                        <div
                          key={ev.id}
                          className="flex items-start gap-3 p-3 rounded-xl bg-[#F6F8FB] border border-[#071A3A]/6"
                        >
                          <span
                            className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${ev.dotClass}`}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-semibold text-[#071A3A] truncate">
                                {ev.title}
                              </p>
                              <span className="text-[10px] font-medium text-slate-400 shrink-0">
                                {ev.time}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                              {ev.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Rich Property Approval Queue Cards */}
              {(activeSection === "overview" || activeSection === "approvals") && (
                <section className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9972B]">
                        On-Site Verification Queue
                      </span>
                      <div className="flex items-center gap-2.5 mt-0.5">
                        <h2 className="font-serif-luxury text-2xl font-semibold text-[#071A3A]">
                          Property Approval Queue
                        </h2>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#F5E8C2] border border-[#C9972B]/40 text-[#071A3A] text-xs font-bold">
                          {pendingProperties.length} Pending
                        </span>
                      </div>
                    </div>
                  </div>

                  {pendingProperties.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-[#071A3A]/8 p-10 text-center shadow-sm">
                      <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto mb-2" />
                      <p className="font-serif-luxury text-xl font-semibold text-[#071A3A]">
                        Approval Queue Cleared
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        New properties submitted in Partner Portal appear here
                        immediately.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                      <AnimatePresence>
                        {pendingProperties.map((prop) => (
                          <motion.div
                            key={prop.id}
                            layout
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{
                              opacity: 0,
                              scale: 0.95,
                              transition: { duration: 0.28 },
                            }}
                            transition={{ duration: 0.35, ease: LUXURY_EASE }}
                            className="bg-white rounded-2xl border border-[#071A3A]/8 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-4"
                          >
                            <div className="flex flex-col sm:flex-row gap-4">
                              <div className="w-full sm:w-40 aspect-[4/3] rounded-xl overflow-hidden shrink-0 border border-[#071A3A]/10 bg-slate-100">
                                <SafeImage
                                  src={prop.image}
                                  alt={prop.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>

                              <div className="flex-1 min-w-0 space-y-2">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex items-center gap-1.5">
                                    <span className="px-2.5 py-0.5 rounded-full bg-[#071A3A] text-[#F5E8C2] text-[10px] font-bold uppercase">
                                      {prop.type}
                                    </span>
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FAF6EE] border border-[#071A3A]/10 text-[11px] font-semibold text-[#071A3A]">
                                      <MapPin className="w-3 h-3 text-[#C9972B]" />
                                      {prop.location}
                                    </span>
                                  </div>
                                  <span className="text-[11px] text-slate-400">
                                    {prop.submittedAt}
                                  </span>
                                </div>

                                <h3 className="font-serif-luxury text-xl font-semibold text-[#071A3A]">
                                  {prop.name}
                                </h3>

                                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                                  {prop.description}
                                </p>

                                {/* Verification Readiness Pills */}
                                <div className="flex flex-wrap gap-1.5 pt-1">
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                                    <FileCheck2 className="w-3 h-3" />
                                    GST Docs ✓
                                  </span>
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF6EE] text-[#071A3A] border border-[#C9972B]/30 text-[10px] font-bold">
                                    <Video className="w-3 h-3 text-[#C9972B]" />
                                    {prop.verifiedVideo
                                      ? "Real Video Uploaded ✓"
                                      : "Photos Uploaded ✓"}
                                  </span>
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                                    <BadgeIndianRupee className="w-3 h-3" />
                                    Price Audit ✓
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="pt-3.5 border-t border-[#071A3A]/8 flex flex-wrap items-center justify-between gap-3">
                              <div>
                                <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                                  Proposed Nightly Rate
                                </span>
                                <span className="text-lg font-bold text-[#071A3A] tabular-nums">
                                  {formatINR(prop.price)}
                                </span>{" "}
                                <span className="text-xs text-slate-500">
                                  / night · {prop.ownerName}
                                </span>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => rejectProperty(prop.id)}
                                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition-colors cursor-pointer"
                                >
                                  <XCircle className="w-3.5 h-3.5" />
                                  <span>Reject</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => approveProperty(prop.id)}
                                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#071A3A] hover:bg-[#C9972B] text-[#F5E8C2] hover:text-[#071A3A] border border-[#C9972B]/60 text-xs font-bold shadow-xs transition-all cursor-pointer"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                  <span>Approve &amp; Publish Live</span>
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  )}
                </section>
              )}

              {/* Partners & Properties Directory Tab */}
              {activeSection === "partners" && (
                <section className="bg-white rounded-2xl border border-[#071A3A]/8 shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-[#071A3A]/8 flex items-center justify-between">
                    <div>
                      <h2 className="font-serif-luxury text-xl font-semibold text-[#071A3A]">
                        Verified Partner &amp; Property Registry
                      </h2>
                      <p className="text-xs text-slate-500">
                        Complete directory across Uttarakhand regions.
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-slate-500 tabular-nums">
                      {properties.length} Total Listings
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#F6F8FB] text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-[#071A3A]/8">
                          <th className="py-3 px-5">Sanctuary</th>
                          <th className="py-3 px-4">Destination</th>
                          <th className="py-3 px-4">Partner Entity</th>
                          <th className="py-3 px-4">Base Tariff</th>
                          <th className="py-3 px-5 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {properties.map((p) => (
                          <tr key={p.id} className="hover:bg-[#FAF6EE]/40">
                            <td className="py-3.5 px-5 font-semibold text-[#071A3A]">
                              {p.name}
                              <div className="text-xs font-normal text-slate-500">
                                {p.type}
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-slate-700">
                              {p.location}
                            </td>
                            <td className="py-3.5 px-4 text-slate-700">
                              {p.ownerName}
                            </td>
                            <td className="py-3.5 px-4 font-bold tabular-nums text-[#071A3A]">
                              {formatINR(p.price)}
                            </td>
                            <td className="py-3.5 px-5 text-right">
                              <span
                                className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold uppercase ${
                                  p.status === "approved"
                                    ? "bg-emerald-50 text-emerald-700"
                                    : p.status === "pending"
                                    ? "bg-amber-50 text-amber-700"
                                    : "bg-rose-50 text-rose-700"
                                }`}
                              >
                                {p.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* Transactions, Commissions & Cancellation Control Table */}
              {(activeSection === "overview" || activeSection === "ledger") && (
                <section className="bg-white rounded-2xl border border-[#071A3A]/8 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                  <div className="px-6 py-4 border-b border-[#071A3A]/8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                      <h2 className="font-serif-luxury text-xl font-semibold text-[#071A3A]">
                        Transactions, Commissions &amp; Cancellations
                      </h2>
                      <p className="text-xs text-slate-500">
                        12% GAVORA commission split and customer cancellation
                        dispute resolution.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {/* Filter Pills */}
                      <div className="flex items-center gap-1 bg-[#F6F8FB] p-1 rounded-xl border border-[#071A3A]/8 overflow-x-auto no-scrollbar">
                        {[
                          "All",
                          "Confirmed",
                          "Cancellation Requested",
                          "Refunded",
                        ].map((tab) => {
                          const active = ledgerFilter === tab;
                          return (
                            <button
                              key={tab}
                              type="button"
                              onClick={() => setLedgerFilter(tab)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                                active
                                  ? "bg-[#071A3A] text-[#F5E8C2]"
                                  : "text-slate-600 hover:text-[#071A3A]"
                              }`}
                            >
                              {tab}
                            </button>
                          );
                        })}
                      </div>

                      {/* Quick Search */}
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search ID, property, guest..."
                          className="pl-8 pr-3 py-1.5 rounded-xl border border-[#071A3A]/12 bg-[#F6F8FB] text-xs text-[#071A3A] focus:outline-none focus:border-[#C9972B] w-48 sm:w-56"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#F6F8FB] text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-[#071A3A]/8">
                          <th className="py-3 px-5">Booking ID</th>
                          <th className="py-3 px-4">Property &amp; Destination</th>
                          <th className="py-3 px-4">Guest</th>
                          <th className="py-3 px-4">Gross Amount</th>
                          <th className="py-3 px-4">GAVORA (12%)</th>
                          <th className="py-3 px-4">Partner Payout (88%)</th>
                          <th className="py-3 px-4">Payout Status</th>
                          <th className="py-3 px-5 text-right">
                            Booking Control
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {filteredLedgerBookings.length === 0 ? (
                          <tr>
                            <td
                              colSpan={8}
                              className="py-8 text-center text-xs text-slate-500"
                            >
                              No matching transactions found for current filter.
                            </td>
                          </tr>
                        ) : (
                          filteredLedgerBookings.map((b) => {
                            const payout = getPayoutStatus(b.status);
                            return (
                              <tr
                                key={b.id}
                                className="hover:bg-[#FAF6EE]/40 transition-colors"
                              >
                                <td className="py-3.5 px-5 font-mono text-xs font-bold text-[#C9972B]">
                                  {b.id}
                                </td>

                                <td className="py-3.5 px-4">
                                  <div className="font-semibold text-[#071A3A]">
                                    {b.propertyName}
                                  </div>
                                  <div className="text-xs text-slate-500">
                                    {b.location}
                                  </div>
                                </td>

                                <td className="py-3.5 px-4">
                                  <div className="flex items-center gap-2.5">
                                    <span className="w-7 h-7 rounded-full bg-[#FAF6EE] border border-[#C9972B]/40 text-[#071A3A] text-[10px] font-bold flex items-center justify-center shrink-0">
                                      {getInitials(b.guestName)}
                                    </span>
                                    <div>
                                      <div className="font-medium text-slate-800">
                                        {b.guestName}
                                      </div>
                                      <div className="text-[11px] text-slate-400">
                                        {b.paymentMethod}
                                      </div>
                                    </div>
                                  </div>
                                </td>

                                <td className="py-3.5 px-4 font-bold tabular-nums text-[#071A3A]">
                                  {formatINR(b.totalAmount)}
                                </td>

                                <td className="py-3.5 px-4 font-bold tabular-nums text-[#C9972B]">
                                  {formatINR(b.gavoraCommission)}
                                </td>

                                <td className="py-3.5 px-4 font-semibold tabular-nums text-emerald-700">
                                  {formatINR(b.partnerPayout)}
                                </td>

                                <td className="py-3.5 px-4">
                                  <span
                                    className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${payout.cls}`}
                                  >
                                    {payout.label}
                                  </span>
                                </td>

                                <td className="py-3.5 px-5 text-right">
                                  <div className="inline-flex flex-col items-end gap-1.5">
                                    <span
                                      className={`px-2.5 py-1 rounded-full border text-[11px] font-bold ${getBookingBadge(
                                        b.status
                                      )}`}
                                    >
                                      {b.status}
                                    </span>

                                    {b.status === "Cancellation Requested" && (
                                      <div className="flex items-center gap-1.5">
                                        <button
                                          type="button"
                                          onClick={() =>
                                            resolveCancellation(
                                              b.id,
                                              "approve_refund"
                                            )
                                          }
                                          className="px-2.5 py-1 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold cursor-pointer"
                                        >
                                          Approve Cancellation
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            resolveCancellation(b.id, "decline")
                                          }
                                          className="px-2.5 py-1 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 text-[11px] font-semibold cursor-pointer"
                                        >
                                          Decline
                                        </button>
                                      </div>
                                    )}
                                  </div>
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
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
