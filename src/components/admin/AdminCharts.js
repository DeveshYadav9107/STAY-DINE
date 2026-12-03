"use client";

import React, { useState, useMemo } from "react";
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  ClientChartContainer,
  LuxuryChartTooltip,
  formatINRCompact,
} from "@/components/dashboard/DashboardPrimitives";
import { formatINR } from "@/utils/formatters";

const CATEGORY_COLORS = {
  "Luxury Resorts": "#071A3A",
  "Boutique Hotels": "#C9972B",
  Homestays: "#E7CFA0",
  "Fine Dining": "#64748B",
};

export function GmvCommissionChart({ totalGMV, totalCommission }) {
  const [granularity, setGranularity] = useState("Monthly");

  const data = useMemo(() => {
    const liveDelta = Math.max(0, totalGMV - 120000);
    const commDelta = Math.max(0, totalCommission - 14000);

    if (granularity === "Quarterly") {
      return [
        { period: "Q1 '26", gmv: 1420000, commission: 170400 },
        { period: "Q2 '26", gmv: 1860000, commission: 223200 },
        { period: "Q3 '26", gmv: 2240000, commission: 268800 },
        {
          period: "Q4 '26",
          gmv: 2680000 + liveDelta,
          commission: 321600 + commDelta,
        },
      ];
    }

    return [
      { period: "Jul", gmv: 540000, commission: 64800 },
      { period: "Aug", gmv: 620000, commission: 74400 },
      { period: "Sep", gmv: 715000, commission: 85800 },
      { period: "Oct", gmv: 890000, commission: 106800 },
      { period: "Nov", gmv: 960000, commission: 115200 },
      { period: "Dec", gmv: 1045000 + liveDelta, commission: 125400 + commDelta },
    ];
  }, [granularity, totalGMV, totalCommission]);

  return (
    <div className="bg-white rounded-2xl border border-[#071A3A]/8 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9972B]">
            Platform Financial Velocity
          </span>
          <h2 className="font-serif-luxury text-xl sm:text-2xl font-semibold text-[#071A3A] mt-0.5">
            GMV vs. Platform Commission (12%)
          </h2>
        </div>

        <div className="inline-flex items-center bg-[#F6F8FB] p-1 rounded-xl border border-[#071A3A]/8 self-start">
          {["Monthly", "Quarterly"].map((mode) => {
            const active = granularity === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setGranularity(mode)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-[#071A3A] text-[#F5E8C2] shadow-xs"
                    : "text-slate-600 hover:text-[#071A3A]"
                }`}
              >
                {mode}
              </button>
            );
          })}
        </div>
      </div>

      <ClientChartContainer heightClass="h-[280px]">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="adminGmvGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#071A3A" stopOpacity={0.28} />
              <stop offset="95%" stopColor="#071A3A" stopOpacity={0.01} />
            </linearGradient>
            <linearGradient id="adminCommGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#C9972B" stopOpacity={0.42} />
              <stop offset="95%" stopColor="#C9972B" stopOpacity={0.04} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#E2E8F0"
          />
          <XAxis
            dataKey="period"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748B", fontSize: 11, fontWeight: 500 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tickFormatter={(val) => formatINRCompact(val)}
            tick={{ fill: "#64748B", fontSize: 11 }}
            width={62}
          />
          <Tooltip
            content={
              <LuxuryChartTooltip
                valueFormatter={(val) => formatINR(val)}
              />
            }
          />
          <Area
            type="monotone"
            dataKey="gmv"
            name="Gross GMV"
            stroke="#071A3A"
            strokeWidth={2.5}
            fillOpacity={1}
            fill="url(#adminGmvGradient)"
          />
          <Area
            type="monotone"
            dataKey="commission"
            name="GAVORA Commission"
            stroke="#C9972B"
            strokeWidth={2.5}
            fillOpacity={1}
            fill="url(#adminCommGradient)"
          />
        </AreaChart>
      </ClientChartContainer>

      <div className="mt-3 pt-3 border-t border-[#071A3A]/8 flex items-center gap-5 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#071A3A]" />
          <span>Gross Booking Volume (₹)</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#C9972B]" />
          <span>Net Commission Earned (12%)</span>
        </span>
      </div>
    </div>
  );
}

export function CategoryDonutChart({ properties, activeBookings }) {
  const categoryData = useMemo(() => {
    const typeLookup = {};
    properties.forEach((p) => {
      typeLookup[p.id] = p.type;
    });

    const buckets = {
      "Luxury Resorts": 4,
      "Boutique Hotels": 2,
      Homestays: 3,
      "Fine Dining": 2,
    };

    activeBookings.forEach((b) => {
      const propType = typeLookup[b.propertyId] || "Resort";
      if (propType === "Resort") buckets["Luxury Resorts"] += 1;
      else if (propType === "Boutique Hotel") buckets["Boutique Hotels"] += 1;
      else if (propType === "Homestay") buckets["Homestays"] += 1;
      else buckets["Fine Dining"] += 1;
    });

    const total = Object.values(buckets).reduce((a, b) => a + b, 0) || 1;
    return Object.entries(buckets).map(([name, value]) => ({
      name,
      value,
      pct: Math.round((value / total) * 100),
      color: CATEGORY_COLORS[name],
    }));
  }, [properties, activeBookings]);

  return (
    <div className="bg-white rounded-2xl border border-[#071A3A]/8 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9972B]">
          Portfolio Mix
        </span>
        <h2 className="font-serif-luxury text-xl sm:text-2xl font-semibold text-[#071A3A] mt-0.5">
          Revenue by Property Category
        </h2>
      </div>

      <div className="relative my-2">
        <ClientChartContainer heightClass="h-[220px]">
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={86}
              paddingAngle={3}
              stroke="none"
            >
              {categoryData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              content={
                <LuxuryChartTooltip
                  valueFormatter={(val, name) => `${val} bookings (${name})`}
                />
              }
            />
          </PieChart>
        </ClientChartContainer>

        {/* Center KPI Label */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-serif-luxury text-2xl font-bold text-[#071A3A] tabular-nums">
            {activeBookings.length}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Live Bookings
          </span>
        </div>
      </div>

      {/* Custom Legend */}
      <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-[#071A3A]/8">
        {categoryData.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-2 text-xs px-2.5 py-1.5 rounded-lg bg-[#F6F8FB]"
          >
            <span className="flex items-center gap-1.5 text-slate-700 truncate">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="truncate">{item.name}</span>
            </span>
            <span className="font-bold tabular-nums text-[#071A3A]">
              {item.pct}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DestinationDemandChart({ activeBookings }) {
  const data = useMemo(() => {
    const baseCities = {
      Rishikesh: { baselineRev: 95000, baselineCount: 4 },
      Mussoorie: { baselineRev: 82000, baselineCount: 3 },
      Nainital: { baselineRev: 68000, baselineCount: 3 },
      "Jim Corbett": { baselineRev: 76000, baselineCount: 3 },
      Mukteshwar: { baselineRev: 48000, baselineCount: 2 },
      Dehradun: { baselineRev: 39000, baselineCount: 2 },
    };

    const map = {};
    Object.entries(baseCities).forEach(([city, seed]) => {
      map[city] = {
        destination: city,
        revenue: seed.baselineRev,
        bookings: seed.baselineCount,
      };
    });

    activeBookings.forEach((b) => {
      if (!map[b.location]) {
        map[b.location] = { destination: b.location, revenue: 0, bookings: 0 };
      }
      map[b.location].revenue += b.totalAmount;
      map[b.location].bookings += 1;
    });

    return Object.values(map).sort((a, b) => b.revenue - a.revenue);
  }, [activeBookings]);

  return (
    <div className="bg-white rounded-2xl border border-[#071A3A]/8 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="mb-5">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9972B]">
          Regional Demand Intelligence
        </span>
        <h2 className="font-serif-luxury text-xl sm:text-2xl font-semibold text-[#071A3A] mt-0.5">
          Uttarakhand Destination Demand
        </h2>
      </div>

      <ClientChartContainer heightClass="h-[280px]">
        <BarChart
          data={data}
          margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#E2E8F0"
          />
          <XAxis
            dataKey="destination"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#475569", fontSize: 11, fontWeight: 500 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tickFormatter={(val) => formatINRCompact(val)}
            tick={{ fill: "#64748B", fontSize: 11 }}
            width={58}
          />
          <Tooltip
            cursor={{ fill: "rgba(245, 232, 194, 0.35)" }}
            content={
              <LuxuryChartTooltip
                valueFormatter={(val, name) =>
                  name === "Bookings" ? `${val} bookings` : formatINR(val)
                }
              />
            }
          />
          <Bar
            dataKey="revenue"
            name="Booking Volume"
            fill="#071A3A"
            radius={[8, 8, 0, 0]}
            maxBarSize={44}
          >
            {data.map((entry, idx) => (
              <Cell
                key={entry.destination}
                fill={idx === 0 ? "#C9972B" : "#071A3A"}
              />
            ))}
          </Bar>
        </BarChart>
      </ClientChartContainer>
    </div>
  );
}
