"use client";

import React, { useState, useMemo } from "react";
import { Calendar, Sparkles, Lock } from "lucide-react";
import { formatINR } from "@/utils/formatters";
import { useGavora } from "@/context/GavoraContext";

const INITIAL_STATUS_CYCLE = ["Available", "Peak Rate", "Booked", "Blocked"];

function buildInitialCalendar(basePrice) {
  const start = new Date("2026-12-03T00:00:00");
  const days = [];
  for (let i = 0; i < 14; i += 1) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const dayOfWeek = d.getDay(); // 0 Sun, 5 Fri, 6 Sat
    let status = "Available";
    if (i === 1 || i === 2 || i === 11 || i === 12) status = "Booked";
    else if (dayOfWeek === 5 || dayOfWeek === 6) status = "Peak Rate";

    days.push({
      iso: d.toISOString().slice(0, 10),
      weekday: d.toLocaleDateString("en-IN", { weekday: "short" }),
      dayNum: d.toLocaleDateString("en-IN", { day: "2-digit" }),
      month: d.toLocaleDateString("en-IN", { month: "short" }),
      isWeekend: dayOfWeek === 0 || dayOfWeek === 5 || dayOfWeek === 6,
      status,
      rateMultiplier: status === "Peak Rate" ? 1.18 : 1,
      baseRef: basePrice,
    });
  }
  return days;
}

export default function AvailabilityCalendarStrip({
  basePrice = 12500,
  propertyName = "Portfolio Flagship",
}) {
  const { showToast } = useGavora();
  const [days, setDays] = useState(() => buildInitialCalendar(basePrice));
  const [selectedIso, setSelectedIso] = useState(null);
  const [weekendSurgeOn, setWeekendSurgeOn] = useState(true);

  const computedDays = useMemo(() => {
    return days.map((d) => {
      const effectiveMultiplier =
        d.status === "Peak Rate"
          ? weekendSurgeOn
            ? 1.2
            : 1.12
          : 1;
      return {
        ...d,
        nightlyRate: Math.round((basePrice * effectiveMultiplier) / 100) * 100,
      };
    });
  }, [days, basePrice, weekendSurgeOn]);

  const handleToggleDay = (iso) => {
    setSelectedIso(iso);
    setDays((prev) =>
      prev.map((day) => {
        if (day.iso !== iso) return day;
        let nextStatus = "Available";
        if (day.status === "Available") nextStatus = "Blocked";
        else if (day.status === "Blocked") nextStatus = "Peak Rate";
        else if (day.status === "Peak Rate") nextStatus = "Available";
        else nextStatus = "Blocked"; // Booked -> Blocked maintenance override
        return { ...day, status: nextStatus };
      })
    );
  };

  const handleBumpWeekend = () => {
    const nextSurge = !weekendSurgeOn;
    setWeekendSurgeOn(nextSurge);
    setDays((prev) =>
      prev.map((d) =>
        d.isWeekend && d.status !== "Booked"
          ? { ...d, status: nextSurge ? "Peak Rate" : "Available" }
          : d
      )
    );
    showToast(
      nextSurge ? "Weekend Dynamic Surge Active" : "Standard Rates Restored",
      nextSurge
        ? "Fri–Sun open dates bumped +20% for peak Uttarakhand demand."
        : "Weekend dates returned to standard base tariff."
    );
  };

  const getCellStyle = (status, isSelected) => {
    const ring = isSelected ? "ring-2 ring-[#071A3A] ring-offset-1" : "";
    if (status === "Booked") {
      return `bg-[#071A3A] text-white border-[#071A3A] ${ring}`;
    }
    if (status === "Peak Rate") {
      return `bg-white text-[#071A3A] border-2 border-[#C9972B] shadow-xs ${ring}`;
    }
    if (status === "Blocked") {
      return `bg-slate-100 text-slate-400 border-slate-200 line-through ${ring}`;
    }
    return `bg-[#FAF6EE] text-[#071A3A] border-[#071A3A]/12 hover:border-[#C9972B] ${ring}`;
  };

  const getStatusPill = (status) => {
    if (status === "Booked") {
      return "bg-[#C9972B] text-[#071A3A]";
    }
    if (status === "Peak Rate") {
      return "bg-[#F5E8C2] text-[#071A3A]";
    }
    if (status === "Blocked") {
      return "bg-slate-200 text-slate-600";
    }
    return "bg-emerald-100 text-emerald-800";
  };

  return (
    <section className="bg-white rounded-2xl border border-[#071A3A]/8 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#C9972B]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9972B]">
              14-Day Dynamic Pricing &amp; Inventory Strip
            </span>
          </div>
          <h2 className="font-serif-luxury text-xl sm:text-2xl font-semibold text-[#071A3A] mt-0.5">
            Availability Calendar · {propertyName}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Click any date tile to cycle between{" "}
            <strong className="text-[#071A3A]">Available</strong>,{" "}
            <strong className="text-[#071A3A]">Blocked</strong>, and{" "}
            <strong className="text-[#C9972B]">Peak Rate</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Legend */}
          <div className="hidden xl:flex items-center gap-3 text-[11px] font-medium text-slate-600 mr-2">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#071A3A]" />
              Booked
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FAF6EE] border border-[#071A3A]/30" />
              Available
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full border-2 border-[#C9972B]" />
              Peak Rate
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              Blocked
            </span>
          </div>

          <button
            type="button"
            onClick={handleBumpWeekend}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              weekendSurgeOn
                ? "bg-[#F5E8C2] border-[#C9972B] text-[#071A3A]"
                : "bg-[#F6F8FB] border-[#071A3A]/12 text-[#071A3A] hover:border-[#C9972B]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C9972B]" />
            <span>
              {weekendSurgeOn ? "Weekend Peak (+20% On)" : "Bump Weekend Rate"}
            </span>
          </button>
        </div>
      </div>

      {/* 14-Day Horizontal Strip */}
      <div className="flex items-stretch gap-2.5 overflow-x-auto pb-2">
        {computedDays.map((day) => {
          const isSelected = selectedIso === day.iso;
          return (
            <button
              key={day.iso}
              type="button"
              onClick={() => handleToggleDay(day.iso)}
              className={`shrink-0 w-[108px] rounded-xl border p-3 text-left transition-all cursor-pointer flex flex-col justify-between min-h-[108px] ${getCellStyle(
                day.status,
                isSelected
              )}`}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider ${
                    day.status === "Booked" ? "text-[#F5E8C2]" : "text-slate-500"
                  }`}
                >
                  {day.weekday}
                </span>
                {day.status === "Blocked" && (
                  <Lock className="w-3 h-3 text-slate-400" />
                )}
              </div>

              <div className="my-1">
                <div className="text-lg font-bold tabular-nums leading-none">
                  {day.dayNum}
                </div>
                <div
                  className={`text-[10px] ${
                    day.status === "Booked" ? "text-slate-300" : "text-slate-400"
                  }`}
                >
                  {day.month}
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-[11px] font-bold tabular-nums">
                  {day.status === "Blocked" ? "—" : formatINR(day.nightlyRate)}
                </div>
                <span
                  className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wide ${getStatusPill(
                    day.status
                  )}`}
                >
                  {day.status === "Peak Rate" ? "Peak" : day.status}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
