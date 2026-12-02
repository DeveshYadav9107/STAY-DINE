"use client";

import React from "react";
import { Globe, Building2, ShieldCheck } from "lucide-react";
import { useGavora } from "@/context/GavoraContext";

export default function RoleSwitcherBar() {
  const { activeRole, setActiveRole, pendingProperties } = useGavora();

  const roles = [
    {
      id: "customer",
      label: "Customer Website",
      icon: Globe,
    },
    {
      id: "partner",
      label: "Partner Dashboard (Hotel Owner)",
      icon: Building2,
    },
    {
      id: "admin",
      label: "Admin Panel (GAVORA HQ)",
      icon: ShieldCheck,
      badge: pendingProperties.length > 0 ? pendingProperties.length : null,
    },
  ];

  return (
    <div className="sticky top-0 z-50 w-full h-11 bg-[#071A3A] border-b border-[#C9972B]/60 text-white flex items-center">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 flex items-center justify-between gap-2">
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest bg-[#C9972B]/20 text-[#F5E8C2] border border-[#C9972B]/40">
            Demo Role Switcher
          </span>
          <span className="hidden lg:inline text-xs text-slate-300">
            Live sync across views
          </span>
        </div>

        <div
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full sm:w-auto"
          role="tablist"
          aria-label="Demo Perspective Switcher"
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
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#C9972B] text-[#071A3A] shadow-sm shadow-[#C9972B]/30"
                    : "text-slate-200 hover:bg-white/10 hover:text-white border border-white/10"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{role.label}</span>
                {role.badge ? (
                  <span
                    className={`ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                      isActive
                        ? "bg-[#071A3A] text-[#F5E8C2]"
                        : "bg-[#C9972B] text-[#071A3A]"
                    }`}
                  >
                    {role.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
