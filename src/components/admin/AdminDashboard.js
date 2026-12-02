"use client";

import React, { useState, useMemo } from "react";
import {
  ShieldCheck,
  TrendingUp,
  Percent,
  Building2,
  Clock,
  CheckCircle2,
  XCircle,
  Compass,
  BarChart3,
  FileSpreadsheet,
  Video,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { useGavora } from "@/context/GavoraContext";
import { formatINR } from "@/utils/formatters";
import SafeImage from "@/components/SafeImage";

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

  const destinationBreakdown = useMemo(() => {
    const map = {};
    activeBookings.forEach((b) => {
      if (!map[b.location]) {
        map[b.location] = { location: b.location, count: 0, revenue: 0 };
      }
      map[b.location].count += 1;
      map[b.location].revenue += b.totalAmount;
    });
    const list = Object.values(map).sort((a, b) => b.revenue - a.revenue);
    const maxRev = list.length > 0 ? Math.max(...list.map((d) => d.revenue)) : 1;
    return list.map((item) => ({
      ...item,
      pct: Math.max(12, Math.round((item.revenue / maxRev) * 100)),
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
    <div className="min-h-[calc(100vh-48px)] bg-[#F8FAFC] flex flex-col lg:flex-row">
      {/* HQ Sidebar */}
      <aside className="lg:w-64 bg-[#071A3A] text-white shrink-0 border-r border-[#C9972B]/35">
        <div className="p-5 border-b border-white/10 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-[#C9972B] text-[#071A3A] flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="font-serif-luxury text-lg font-bold tracking-wider text-white">
              GAVORA HQ
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#F5E8C2]">
              Executive Control
            </div>
          </div>
        </div>

        <nav className="p-3 flex lg:flex-col gap-1.5 overflow-x-auto">
          {[
            { id: "all", label: "HQ Command Center", icon: ShieldCheck },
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
            { id: "analytics", label: "Destination Analytics", icon: BarChart3 },
          ].map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? "bg-[#C9972B] text-[#071A3A]"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.badge > 0 ? (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      active
                        ? "bg-[#071A3A] text-[#F5E8C2]"
                        : "bg-[#C9972B] text-[#071A3A]"
                    }`}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:block p-4 m-3 mt-6 rounded-xl bg-white/5 border border-[#C9972B]/30 space-y-2.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#F5E8C2]">
            Trust Audit Engine
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Approving a property immediately publishes it live on the Customer
            Website with verified badges.
          </p>
          <button
            onClick={() => setActiveRole("customer")}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#C9972B] hover:text-[#F5E8C2] cursor-pointer"
          >
            <span>Verify on Customer Site</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* Main Executive Workspace */}
      <main className="flex-1 p-4 sm:p-7 lg:p-8 max-w-7xl w-full mx-auto space-y-7">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#C9972B]">
              Platform Governance &amp; Economics
            </span>
            <h1 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#071A3A] mt-0.5">
              GAVORA HQ Executive Console
            </h1>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#071A3A] shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Uttarakhand Marketplace Live</span>
          </div>
        </div>

        {/* Platform KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Total Booking Volume (GMV)
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#F5E8C2]/70 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-[#071A3A]" />
              </div>
            </div>
            <div className="mt-3 text-2xl font-bold text-[#071A3A]">
              {formatINR(totalGMV)}
            </div>
            <p className="text-[11px] text-emerald-700 font-medium mt-1">
              Across {activeBookings.length} active transactions
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Platform Commission (12%)
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#F5E8C2]/70 flex items-center justify-center">
                <Percent className="w-4 h-4 text-[#071A3A]" />
              </div>
            </div>
            <div className="mt-3 text-2xl font-bold text-[#C9972B]">
              {formatINR(totalCommission)}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              12% standard GAVORA take rate
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Active Approved Properties
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#F5E8C2]/70 flex items-center justify-center">
                <Building2 className="w-4 h-4 text-[#071A3A]" />
              </div>
            </div>
            <div className="mt-3 text-2xl font-bold text-[#071A3A]">
              {approvedProperties.length}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Live on Customer Website
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#C9972B]/60 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Pending Property Approvals
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#C9972B] text-[#071A3A] text-xs font-bold">
                {pendingProperties.length} Queue
              </span>
            </div>
            <div className="mt-3 text-2xl font-bold text-[#071A3A]">
              {pendingProperties.length}
            </div>
            <p className="text-[11px] text-amber-700 font-medium mt-1">
              {pendingProperties.length > 0
                ? "Awaiting GAVORA quality sign-off"
                : "All submissions reviewed"}
            </p>
          </div>
        </div>

        {/* Property Approval Queue */}
        {(activeSection === "all" || activeSection === "approvals") && (
          <section className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-serif-luxury text-lg font-semibold text-[#071A3A]">
                    Property Approval Queue
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F5E8C2] text-[#071A3A] text-xs font-bold">
                    {pendingProperties.length} Pending
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Review partner submissions and field videos. Approving pushes
                  the listing live immediately.
                </p>
              </div>
            </div>

            {pendingProperties.length === 0 ? (
              <div className="p-8 text-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                <p className="font-serif-luxury text-base font-semibold text-[#071A3A]">
                  Approval Queue Clear
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Submit a new property from the Partner Dashboard to see it
                  appear here in real time.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {pendingProperties.map((prop) => (
                  <div
                    key={prop.id}
                    className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5 hover:bg-slate-50/70 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="w-full sm:w-40 aspect-[16/10] rounded-xl overflow-hidden shrink-0 border border-slate-200 bg-slate-100">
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
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F5E8C2] text-[#071A3A] text-[10px] font-bold">
                              <Video className="w-3 h-3 text-[#C9972B]" />
                              Video Tour Attached
                            </span>
                          )}
                        </div>

                        <h3 className="font-serif-luxury text-lg font-semibold text-[#071A3A]">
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
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Approve</span>
                      </button>

                      <button
                        onClick={() => rejectProperty(prop.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition-colors cursor-pointer"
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

        {/* Bookings, Commissions & Transactions Ledger */}
        {(activeSection === "all" || activeSection === "ledger") && (
          <section className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-serif-luxury text-lg font-semibold text-[#071A3A]">
                  Bookings, Commissions &amp; Transactions Ledger
                </h2>
                <p className="text-xs text-slate-500">
                  Full settlement transparency and live cancellation dispute
                  resolution.
                </p>
              </div>
              {cancellationRequestsCount > 0 && (
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold">
                  {cancellationRequestsCount} Cancellation{" "}
                  {cancellationRequestsCount === 1 ? "Request" : "Requests"}
                </span>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">
                    <th className="py-3 px-5">Booking ID</th>
                    <th className="py-3 px-4">Property</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Gross Amount</th>
                    <th className="py-3 px-4">GAVORA (12%)</th>
                    <th className="py-3 px-4">Partner Payout</th>
                    <th className="py-3 px-5 text-right">Status &amp; Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {bookings.map((b) => (
                    <tr
                      key={b.id}
                      className="hover:bg-slate-50/80 transition-colors"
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
                                className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold cursor-pointer"
                              >
                                Approve Refund
                              </button>
                              <button
                                onClick={() =>
                                  resolveCancellation(b.id, "decline")
                                }
                                className="px-2.5 py-1 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-[11px] font-semibold cursor-pointer"
                              >
                                Keep Booking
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

        {/* Analytics Breakdown */}
        {(activeSection === "all" || activeSection === "analytics") && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Bookings by Destination */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="font-serif-luxury text-lg font-semibold text-[#071A3A]">
                    Booking Volume by Uttarakhand Destination
                  </h2>
                  <p className="text-xs text-slate-500">
                    Live GMV distribution across active destinations
                  </p>
                </div>
                <BarChart3 className="w-5 h-5 text-[#C9972B]" />
              </div>

              <div className="space-y-4">
                {destinationBreakdown.map((item) => (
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
                    <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#071A3A] to-[#C9972B] transition-all duration-500"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Revenue Split */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs flex flex-col justify-between">
              <div>
                <h2 className="font-serif-luxury text-lg font-semibold text-[#071A3A]">
                  Platform Revenue Split
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Transparent settlement split per booking (zero hidden guest
                  fees)
                </p>

                {/* Stacked Bar */}
                <div className="mt-6">
                  <div className="w-full h-6 rounded-full overflow-hidden flex bg-slate-100 border border-slate-200">
                    <div
                      className="bg-[#071A3A] h-full flex items-center justify-center text-[10px] font-bold text-[#F5E8C2]"
                      style={{ width: "88%" }}
                    >
                      88% Partner
                    </div>
                    <div
                      className="bg-[#C9972B] h-full flex items-center justify-center text-[10px] font-bold text-[#071A3A]"
                      style={{ width: "12%" }}
                    >
                      12%
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80">
                    <div className="flex items-center gap-2.5">
                      <span className="w-3 h-3 rounded-full bg-[#071A3A]" />
                      <span className="font-medium text-slate-700">
                        Partner Payouts (88%)
                      </span>
                    </div>
                    <span className="font-bold text-[#071A3A]">
                      {formatINR(totalPartnerPayout)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#F5E8C2]/35 border border-[#C9972B]/40">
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

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Hidden Customer Fee Charged</span>
                <span className="font-bold text-emerald-700">₹0 (Guaranteed)</span>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
