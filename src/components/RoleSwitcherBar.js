"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, Building2, ShieldCheck } from "lucide-react";
import { useGavora } from "@/context/GavoraContext";

export default function RoleSwitcherBar() {
  const { activeRole, setActiveRole, pendingProperties } = useGavora();

  const roles = [
    { id: "customer", label: "Customer Experience", icon: Globe },
    { id: "partner", label: "Partner Portal (Hotelier)", icon: Building2 },
    {
      id: "admin",
      label: "Admin HQ (GAVORA)",
      icon: ShieldCheck,
      badge: pendingProperties.length,
    },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-10 bg-[#041026]/95 backdrop-blur-xl border-b border-[#C9972B]/25 text-xs text-white">
      <div className="max-w-7xl mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-3">
        <div className="hidden md:flex items-center gap-2 text-[11px] tracking-widest uppercase text-slate-400">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C9972B] animate-pulse" />
          <span>GAVORA Live Switcher</span>
        </div>

        <div
          className="flex items-center gap-1 overflow-x-auto no-scrollbar w-full md:w-auto justify-start md:justify-end"
          role="tablist"
          aria-label="Demo Mode Switcher"
        >
          {roles.map((role) => {
            const Icon = role.icon;
            const isActive = activeRole === role.id;
            return (
              <button
                key={role.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveRole(role.id)}
                className={`relative px-3 py-1 rounded-full flex items-center gap-1.5 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? "text-[#071A3A] font-semibold"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="demo-role-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                    className="absolute inset-0 rounded-full bg-[#C9972B]"
                  />
                )}
                <Icon className="relative z-10 w-3 h-3 shrink-0" />
                <span className="relative z-10">{role.label}</span>
                {role.badge > 0 && (
                  <span
                    className={`relative z-10 px-1.5 py-0 rounded-full text-[10px] font-bold ${
                      isActive
                        ? "bg-[#041026] text-[#F5E8C2]"
                        : "bg-[#C9972B]/25 text-[#F5E8C2] border border-[#C9972B]/40"
                    }`}
                  >
                    {role.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
