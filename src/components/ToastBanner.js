"use client";

import React from "react";
import { CheckCircle2, AlertTriangle, X } from "lucide-react";
import { useGavora } from "@/context/GavoraContext";

export default function ToastBanner() {
  const { toast, dismissToast } = useGavora();

  if (!toast) return null;

  const isWarning = toast.variant === "warning";

  return (
    <div className="fixed bottom-5 right-5 z-[100] max-w-sm w-[calc(100%-2.5rem)] animate-in fade-in slide-in-from-bottom-4 duration-200">
      <div className="bg-[#071A3A] text-white border border-[#C9972B]/70 rounded-xl shadow-2xl p-4 flex items-start gap-3">
        <div
          className={`mt-0.5 shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
            isWarning
              ? "bg-amber-500/20 text-amber-300"
              : "bg-[#C9972B]/20 text-[#F5E8C2]"
          }`}
        >
          {isWarning ? (
            <AlertTriangle className="w-4 h-4" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#C9972B]" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-[#F5E8C2]">{toast.title}</p>
          <p className="text-xs text-slate-200 mt-0.5 leading-relaxed">
            {toast.message}
          </p>
        </div>
        <button
          onClick={dismissToast}
          aria-label="Close notification"
          className="text-slate-400 hover:text-white transition-colors p-0.5"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
