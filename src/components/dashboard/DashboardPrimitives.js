"use client";

import React, { useSyncExternalStore } from "react";
import { ResponsiveContainer } from "recharts";
import { formatINR } from "@/utils/formatters";

const emptySubscribe = () => () => {};

export function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function formatINRCompact(amount) {
  const num = Number(amount) || 0;
  if (num >= 10000000) {
    return `₹${(num / 10000000).toFixed(2)}Cr`;
  }
  if (num >= 100000) {
    return `₹${(num / 100000).toFixed(1)}L`;
  }
  if (num >= 1000) {
    return `₹${Math.round(num / 1000)}k`;
  }
  return formatINR(num);
}

export function getInitials(name) {
  if (!name) return "G";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ""}${parts[parts.length - 1][0] || ""}`.toUpperCase();
}

export function ClientChartContainer({
  heightClass = "h-[280px]",
  children,
}) {
  const isClient = useIsClient();

  return (
    <div className={`${heightClass} w-full relative`}>
      {isClient ? (
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          {children}
        </ResponsiveContainer>
      ) : (
        <div className="w-full h-full rounded-xl bg-[#F6F8FB] animate-pulse" />
      )}
    </div>
  );
}

export function LuxuryChartTooltip({
  active,
  payload,
  label,
  valueFormatter,
}) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="bg-[#071A3A]/95 backdrop-blur-xl border border-[#C9972B]/45 rounded-xl px-3.5 py-2.5 shadow-2xl text-white min-w-[160px]">
      {label && (
        <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5E8C2]/80 mb-1.5 border-b border-white/10 pb-1">
          {label}
        </div>
      )}
      <div className="space-y-1">
        {payload.map((entry, idx) => {
          const val = entry.value;
          const formatted = valueFormatter
            ? valueFormatter(val, entry.name, entry)
            : typeof val === "number" && val >= 500
            ? formatINR(val)
            : val;

          return (
            <div
              key={`${entry.name || entry.dataKey}-${idx}`}
              className="flex items-center justify-between gap-4 text-xs"
            >
              <span className="flex items-center gap-1.5 text-slate-200">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: entry.color || "#C9972B" }}
                />
                <span>{entry.name}</span>
              </span>
              <span className="font-bold tabular-nums text-[#C9972B]">
                {formatted}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function MiniSparkline({
  data = [24, 32, 29, 44, 41, 56, 68],
  stroke = "#C9972B",
  id = "spark",
}) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const width = 96;
  const height = 34;
  const padY = 4;

  const points = data.map((val, idx) => {
    const x = (idx / Math.max(1, data.length - 1)) * width;
    const y = height - padY - ((val - min) / range) * (height - padY * 2);
    return { x, y };
  });

  const linePath = points
    .map((pt, i) => `${i === 0 ? "M" : "L"}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L${width},${height} L0,${height} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-24 h-9 overflow-visible shrink-0"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.32" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#grad-${id})`} />
      <path
        d={linePath}
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
