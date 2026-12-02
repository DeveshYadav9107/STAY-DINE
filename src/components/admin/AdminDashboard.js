"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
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
} from "lucide-react";
import { useGavora } from "@/context/GavoraContext";
import { formatINR } from "@/utils/formatters";
import SafeImage from "@/components/SafeImage";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function AdminDashboard() {
  const {
    approvedProperties,
    pendingProperties,
    bookings,
    approveProperty,
    rejectProperty,
    resolveCancellation,
    setActiveRole,
  } = useGavora();

  const [activeSection, setActiveSection] = useState("all"); // "all" | "approvals" | "ledger" | "analytics"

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

  const totalPartnerPayout = useMemo(
    () => activeBookings.reduce((sum, b) => sum + b.partnerPayout, 0),
    [activeBookings]
  );

  const cancellationRequestsCount = useMemo(
    () =>
      bookings.filter((b) => b.status === "Cancellation Requested").length,
    [bookings]
  );

  const destinationDemand = useMemo(() => {
    const destinations = [
      "Rishikesh",
      "Mussoorie",
      "Nainital",
      "Jim Corbett",
      "Mukteshwar",
    ];
    const map = {};
    destinations.forEach((d) => {
      map[d] = { location: d, count: 0, revenue: 0 };
    });
    activeBookings.forEach((b) => {
      if (!map[b.location]) {
        map[b.location] = { location: b.location, count: 0, revenue: 0 };
      }
      map[b.location].count += 1;
      map[b.location].revenue += b.totalAmount;
    });
    const list = Object.values(map).sort((a, b) => b.revenue - a.revenue);
    const maxRev = Math.max(1, ...list.map((d) => d.revenue));
    return list.map((item) => ({
      ...item,
      pct: item.revenue > 0 ? Math.max(14, Math.round((item.revenue / maxRev) * 100)) : 4,
    }));
  }, [activeBookings]);

  const getStatusBadge = (status) => {
    if (status === "Confirmed") {
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    }
    if (status === "Cancellation Requested") {
      return "bg-amber-100 text-amber-800 border-amber-200";
    }
    return "bg-slate-100 text-slate-600 border-slate-200";
  };

  return (
    <div className="min-h-screen pt-10 bg-[#F8FAFC] flex flex-col lg:flex-row">
      {/* Executive Dark Navy Sidebar */}
      <aside className="lg:w-64 bg-[#071A3A] text-white shrink-0 border-r border-[#C9972B]/25">
        <div className="p-5 border-b border-white/10">
          <div className="font-serif-luxury text-2xl font-semibold tracking-[0.14em] text-[#F5E8C2] leading-none">
            GAVORA HQ
          </div>
          <div className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#C9972B] mt-1">
            Founder Control Panel
          </div>
        </div>

        <nav className="p-3 flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar">
          {[
            { id: "all", label: "Command Overview", icon: ShieldCheck },
            {
              id: "approvals",
              label: "Approval Queue",
              icon: Clock,
              badge: pendingProperties.length,
            },
            {
              id: "ledger",
              label: "Transactions Ledger",
              icon: FileSpreadsheet,
              badge: cancellationRequestsCount,
            },
            {
              id: "analytics",
              label: "Destination Demand",
              icon: BarChart3,
            },
          ].map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`relative flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? "text-[#071A3A]"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="admin-sidebar-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-xl bg-[#C9972B]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.badge > 0 && (
                  <span
                    className={`relative z-10 px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      active
                        ? "bg-[#041026] text-[#F5E8C2]"
                        : "bg-[#C9972B] text-[#071A3A]"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:block p-4 m-3 mt-6 rounded-2xl bg-white/5 border border-white/10 space-y-2.5">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9972B]">
            Verification Engine
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Approving a property here publishes it directly to the Customer
            Curated Collection.
          </p>
          <button
            onClick={() => setActiveRole("customer")}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5E8C2] hover:text-[#C9972B] cursor-pointer"
          >
            <span>Inspect Live Website</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* Main Analytics Canvas */}
      <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C9972B]">
              Executive Governance
            </span>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#071A3A] mt-0.5">
              GAVORA Marketplace Control
            </h1>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#071A3A]/10 text-xs font-semibold text-[#071A3A] shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Uttarakhand Network Live</span>
          </div>
        </div>

        {/* 4 Platform KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-[#071A3A]/10 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Gross Booking Volume
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#FAF6EE] border border-[#C9972B]/30 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-[#071A3A]" />
              </div>
            </div>
            <div className="mt-3 text-2xl font-bold text-[#071A3A]">
              {formatINR(totalGMV)}
            </div>
            <p className="text-[11px] text-emerald-700 font-medium mt-1">
              {activeBookings.length} active transactions
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#071A3A]/10 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                GAVORA Commission (12%)
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#FAF6EE] border border-[#C9972B]/30 flex items-center justify-center">
                <Percent className="w-4 h-4 text-[#071A3A]" />
              </div>
            </div>
            <div className="mt-3 text-2xl font-bold text-[#C9972B]">
              {formatINR(totalCommission)}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Platform net take rate
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#071A3A]/10 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Verified Live Properties
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#FAF6EE] border border-[#C9972B]/30 flex items-center justify-center">
                <Building2 className="w-4 h-4 text-[#071A3A]" />
              </div>
            </div>
            <div className="mt-3 text-2xl font-bold text-[#071A3A]">
              {approvedProperties.length}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Published on Customer View
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#C9972B]/55 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Pending Approvals
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#C9972B] text-[#071A3A] text-xs font-bold">
                {pendingProperties.length} Live
              </span>
            </div>
            <div className="mt-3 text-2xl font-bold text-[#071A3A]">
              {pendingProperties.length}
            </div>
            <p className="text-[11px] text-amber-700 font-medium mt-1">
              {pendingProperties.length > 0
                ? "Awaiting GAVORA quality sign-off"
                : "Queue completely reviewed"}
            </p>
          </div>
        </div>

        {/* Live Property Approval Queue */}
        {(activeSection === "all" || activeSection === "approvals") && (
          <section className="bg-white rounded-2xl border border-[#071A3A]/10 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-[#071A3A]/10 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-serif-luxury text-xl font-semibold text-[#071A3A]">
                    Live Property Approval Queue
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F5E8C2] text-[#071A3A] text-xs font-bold border border-[#C9972B]/35">
                    {pendingProperties.length} Pending
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Approving publishes the sanctuary directly onto the Customer
                  Website grid.
                </p>
              </div>
            </div>

            {pendingProperties.length === 0 ? (
              <div className="p-8 text-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                <p className="font-serif-luxury text-lg font-semibold text-[#071A3A]">
                  All Pending Listings Reviewed
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Submit a property from Partner Portal (Hotelier) to inspect
                  real-time onboarding here.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {pendingProperties.map((prop) => (
                  <div
                    key={prop.id}
                    className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5 hover:bg-[#FAF6EE]/40 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="w-full sm:w-44 aspect-[4/3] rounded-xl overflow-hidden shrink-0 border border-[#071A3A]/10 bg-slate-100">
                        <SafeImage
                          src={prop.image}
                          alt={prop.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#071A3A] text-[#F5E8C2] text-[10px] font-bold uppercase">
                            {prop.type}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
                            <MapPin className="w-3.5 h-3.5 text-[#C9972B]" />
                            {prop.subLocation}
                          </span>
                          {prop.verifiedVideo && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F5E8C2] text-[#071A3A] text-[10px] font-bold">
                              <Video className="w-3 h-3 text-[#C9972B]" />
                              Video Attached
                            </span>
                          )}
                        </div>

                        <h3 className="font-serif-luxury text-xl font-semibold text-[#071A3A]">
                          {prop.name}
                        </h3>

                        <p className="text-xs text-slate-600 max-w-2xl line-clamp-2">
                          {prop.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
                          <span className="text-slate-500">
                            Partner:{" "}
                            <strong className="text-[#071A3A]">
                              {prop.ownerName}
                            </strong>
                          </span>
                          <span className="text-slate-500">
                            Tariff:{" "}
                            <strong className="text-[#071A3A]">
                              {formatINR(prop.price)} / night
                            </strong>
                          </span>
                          <span className="text-slate-400">
                            Submitted {prop.submittedAt}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        onClick={() => approveProperty(prop.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Approve</span>
                      </button>

                      <button
                        onClick={() => rejectProperty(prop.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition-colors cursor-pointer"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>Reject</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Transactions, Commissions & Cancellations Table */}
        {(activeSection === "all" || activeSection === "ledger") && (
          <section className="bg-white rounded-2xl border border-[#071A3A]/10 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-[#071A3A]/10 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-serif-luxury text-xl font-semibold text-[#071A3A]">
                  Transactions, Commissions &amp; Cancellations
                </h2>
                <p className="text-xs text-slate-500">
                  12% GAVORA platform fee, 88% hotel payout, and cancellation
                  resolution.
                </p>
              </div>
              {cancellationRequestsCount > 0 && (
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold">
                  {cancellationRequestsCount} Cancellation Request
                  {cancellationRequestsCount > 1 ? "s" : ""}
                </span>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-[#071A3A]/10">
                    <th className="py-3 px-5">Booking ID</th>
                    <th className="py-3 px-4">Property</th>
                    <th className="py-3 px-4">Guest</th>
                    <th className="py-3 px-4">Gross Amount</th>
                    <th className="py-3 px-4">GAVORA (12%)</th>
                    <th className="py-3 px-4">Hotel Payout (88%)</th>
                    <th className="py-3 px-5 text-right">Status &amp; Action</th>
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
                          {b.propertyName}
                        </div>
                        <div className="text-xs text-slate-500">
                          {b.location}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-slate-800">
                          {b.guestName}
                        </div>
                        <div className="text-xs text-slate-500">
                          {b.paymentMethod}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#071A3A]">
                        {formatINR(b.totalAmount)}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-[#C9972B]">
                        {formatINR(b.gavoraCommission)}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-emerald-700">
                        {formatINR(b.partnerPayout)}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <div className="inline-flex flex-col items-end gap-1.5">
                          <span
                            className={`px-2.5 py-1 rounded-full border text-[11px] font-bold ${getStatusBadge(
                              b.status
                            )}`}
                          >
                            {b.status}
                          </span>

                          {b.status === "Cancellation Requested" && (
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() =>
                                  resolveCancellation(b.id, "approve_refund")
                                }
                                className="px-2.5 py-1 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold cursor-pointer"
                              >
                                Approve Refund
                              </button>
                              <button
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
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Destination Demand Animated Framer Motion Bar Chart */}
        {(activeSection === "all" || activeSection === "analytics") && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#071A3A]/10 p-6 shadow-xs">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="font-serif-luxury text-xl font-semibold text-[#071A3A]">
                    Destination Demand Bar Chart
                  </h2>
                  <p className="text-xs text-slate-500">
                    Booking volume across Rishikesh, Mussoorie, Nainital, Jim
                    Corbett &amp; Mukteshwar
                  </p>
                </div>
                <BarChart3 className="w-5 h-5 text-[#C9972B]" />
              </div>

              <div className="space-y-4">
                {destinationDemand.map((item, idx) => (
                  <div key={item.location} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#071A3A] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#C9972B]" />
                        {item.location}
                        <span className="text-slate-400 font-normal">
                          ({item.count}{" "}
                          {item.count === 1 ? "booking" : "bookings"})
                        </span>
                      </span>
                      <span className="text-[#071A3A] font-bold">
                        {formatINR(item.revenue)}
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-[#FAF6EE] border border-[#071A3A]/8 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.pct}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.8,
                          delay: idx * 0.08,
                          ease: LUXURY_EASE,
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-[#071A3A] to-[#C9972B]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl border border-[#071A3A]/10 p-6 shadow-xs flex flex-col justify-between">
              <div>
                <h2 className="font-serif-luxury text-xl font-semibold text-[#071A3A]">
                  Platform Economics Split
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Automated escrow distribution across every verified booking
                </p>

                <div className="mt-6 w-full h-6 rounded-full overflow-hidden flex bg-slate-100 border border-[#071A3A]/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "88%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.85, ease: LUXURY_EASE }}
                    className="bg-[#071A3A] h-full flex items-center justify-center text-[10px] font-bold text-[#F5E8C2]"
                  >
                    88% Hotelier
                  </motion.div>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "12%" }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.85,
                      delay: 0.15,
                      ease: LUXURY_EASE,
                    }}
                    className="bg-[#C9972B] h-full flex items-center justify-center text-[10px] font-bold text-[#071A3A]"
                  >
                    12%
                  </motion.div>
                </div>

                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8FAFC] border border-[#071A3A]/10">
                    <div className="flex items-center gap-2.5">
                      <span className="w-3 h-3 rounded-full bg-[#071A3A]" />
                      <span className="font-medium text-slate-700">
                        Hotel Payouts (88%)
                      </span>
                    </div>
                    <span className="font-bold text-[#071A3A]">
                      {formatINR(totalPartnerPayout)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF6EE] border border-[#C9972B]/40">
                    <div className="flex items-center gap-2.5">
                      <span className="w-3 h-3 rounded-full bg-[#C9972B]" />
                      <span className="font-medium text-[#071A3A]">
                        GAVORA Commission (12%)
                      </span>
                    </div>
                    <span className="font-bold text-[#071A3A]">
                      {formatINR(totalCommission)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#071A3A]/10 flex items-center justify-between text-xs text-slate-500">
                <span>Hidden Customer Surcharge</span>
                <span className="font-bold text-emerald-700">₹0 Guaranteed</span>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
