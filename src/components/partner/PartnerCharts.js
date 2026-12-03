"use client";

import React, { useState, useMemo } from "react";
import {
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { Video, CheckCircle2, ShieldCheck, TrendingUp } from "lucide-react";
import {
  ClientChartContainer,
  LuxuryChartTooltip,
  formatINRCompact,
} from "@/components/dashboard/DashboardPrimitives";
import { formatINR } from "@/utils/formatters";

const FUNNEL_STEPS = [
  { label: "Profile Views", pct: 100, count: "4,820", barClass: "bg-[#071A3A]" },
  { label: "Video Watches", pct: 82, count: "3,952", barClass: "bg-[#C9972B]" },
  {
    label: "Checkout Initiated",
    pct: 41,
    count: "1,976",
    barClass: "bg-[#0F2B5B]",
  },
  {
    label: "Confirmed Bookings",
    pct: 28,
    count: "1,350",
    barClass: "bg-emerald-600",
  },
];

const VERIFICATION_ITEMS = [
  "On-Site Photos",
  "4K Video Tour",
  "Zero Hidden Fee Pledge",
];

export default function PartnerCharts({ liveRevenueTotal, selectedProp }) {
  const [timeframe, setTimeframe] = useState("30 Days");

  const chartSeries = useMemo(() => {
    const liveDelta = Math.max(0, liveRevenueTotal - 110000);

    if (timeframe === "7 Days") {
      return [
        { label: "Thu", revenue: 38400, occupancy: 71 },
        { label: "Fri", revenue: 54200, occupancy: 84 },
        { label: "Sat", revenue: 68900, occupancy: 92 },
        { label: "Sun", revenue: 61500, occupancy: 88 },
        { label: "Mon", revenue: 41200, occupancy: 69 },
        { label: "Tue", revenue: 46800, occupancy: 74 },
        { label: "Today", revenue: 56400 + liveDelta, occupancy: 81 },
      ];
    }

    if (timeframe === "6 Months") {
      return [
        { label: "Jul", revenue: 215000, occupancy: 64 },
        { label: "Aug", revenue: 248000, occupancy: 69 },
        { label: "Sep", revenue: 289000, occupancy: 74 },
        { label: "Oct", revenue: 364000, occupancy: 83 },
        { label: "Nov", revenue: 412000, occupancy: 86 },
        { label: "Dec", revenue: 445000 + liveDelta, occupancy: 89 },
      ];
    }

    return [
      { label: "Wk 1", revenue: 94000, occupancy: 70 },
      { label: "Wk 2", revenue: 112000, occupancy: 75 },
      { label: "Wk 3", revenue: 126500, occupancy: 79 },
      { label: "Wk 4", revenue: 138000 + liveDelta, occupancy: 84 },
    ];
  }, [timeframe, liveRevenueTotal]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Left 8 Cols: Revenue & Occupancy Trend AreaChart */}
      <div className="lg:col-span-8 bg-white rounded-2xl border border-[#071A3A]/8 p-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9972B]">
                Performance Analytics
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                <TrendingUp className="w-3 h-3" />
                +18.4%
              </span>
            </div>
            <h2 className="font-serif-luxury text-xl sm:text-2xl font-semibold text-[#071A3A] mt-0.5">
              Revenue &amp; Occupancy Trend
            </h2>
          </div>

          <div className="inline-flex items-center bg-[#F6F8FB] p-1 rounded-xl border border-[#071A3A]/8 self-start">
            {["7 Days", "30 Days", "6 Months"].map((tf) => {
              const active = timeframe === tf;
              return (
                <button
                  key={tf}
                  type="button"
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#071A3A] text-[#F5E8C2] shadow-xs"
                      : "text-slate-600 hover:text-[#071A3A]"
                  }`}
                >
                  {tf}
                </button>
              );
            })}
          </div>
        </div>

        <ClientChartContainer heightClass="h-[280px]">
          <ComposedChart
            data={chartSeries}
            margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient
                id="partnerRevGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="5%" stopColor="#C9972B" stopOpacity={0.38} />
                <stop offset="95%" stopColor="#C9972B" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#E2E8F0"
            />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748B", fontSize: 11, fontWeight: 500 }}
            />
            <YAxis
              yAxisId="left"
              axisLine={false}
              tickLine={false}
              tickFormatter={(val) => formatINRCompact(val)}
              tick={{ fill: "#64748B", fontSize: 11 }}
              width={62}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              domain={[0, 100]}
              axisLine={false}
              tickLine={false}
              tickFormatter={(val) => `${val}%`}
              tick={{ fill: "#071A3A", fontSize: 11 }}
              width={40}
            />
            <Tooltip
              content={
                <LuxuryChartTooltip
                  valueFormatter={(val, name) =>
                    name === "Occupancy" ? `${val}%` : formatINR(val)
                  }
                />
              }
            />
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke="#C9972B"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#partnerRevGradient)"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="occupancy"
              name="Occupancy"
              stroke="#071A3A"
              strokeWidth={2}
              dot={{ r: 3.5, fill: "#071A3A", strokeWidth: 0 }}
              activeDot={{ r: 5, fill: "#C9972B" }}
            />
          </ComposedChart>
        </ClientChartContainer>

        <div className="mt-3 pt-3 border-t border-[#071A3A]/8 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C9972B]" />
              <span>Net Revenue (₹)</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#071A3A]" />
              <span>Occupancy Rate (%)</span>
            </span>
          </div>
          <span className="tabular-nums text-[11px] font-medium text-slate-500">
            Scope: {selectedProp ? selectedProp.name : "All Portfolio Properties"}
          </span>
        </div>
      </div>

      {/* Right 4 Cols: Trust & Conversion Breakdown */}
      <div className="lg:col-span-4 bg-white rounded-2xl border border-[#071A3A]/8 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9972B]">
                Video Trust Funnel
              </span>
              <h2 className="font-serif-luxury text-xl font-semibold text-[#071A3A]">
                Trust &amp; Conversion
              </h2>
            </div>
            <div className="w-9 h-9 rounded-xl bg-[#FAF6EE] border border-[#C9972B]/35 flex items-center justify-center">
              <Video className="w-4 h-4 text-[#C9972B]" />
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed mb-5">
            Your{" "}
            <strong className="text-[#071A3A]">
              GAVORA Verified Walkthrough Video
            </strong>{" "}
            drives higher checkout intent with zero tariff drop-off.
          </p>

          <div className="space-y-3.5">
            {FUNNEL_STEPS.map((step) => (
              <div key={step.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#071A3A]">
                    {step.label}
                  </span>
                  <span className="tabular-nums font-bold text-[#071A3A]">
                    {step.pct}%{" "}
                    <span className="text-slate-400 font-normal">
                      ({step.count})
                    </span>
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#F6F8FB] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${step.barClass} transition-all duration-500`}
                    style={{ width: `${step.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Verification Checklist */}
        <div className="mt-6 rounded-xl bg-[#FAF6EE] border border-[#C9972B]/35 p-4 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#071A3A]">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C9972B]" />
              <span>Verification Status</span>
            </span>
            <span className="text-emerald-700">100% Verified</span>
          </div>

          <div className="grid grid-cols-1 gap-1.5">
            {VERIFICATION_ITEMS.map((item) => (
              <div
                key={item}
                className="flex items-center justify-between text-xs text-[#071A3A]"
              >
                <span>{item}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
