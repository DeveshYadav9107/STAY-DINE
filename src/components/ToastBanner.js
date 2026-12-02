"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertTriangle, X } from "lucide-react";
import { useGavora } from "@/context/GavoraContext";

export default function ToastBanner() {
  const { toast, dismissToast } = useGavora();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-[100] max-w-sm w-[calc(100%-2.5rem)]"
        >
          <div className="bg-[#041026]/95 backdrop-blur-xl text-white border border-[#C9972B]/50 rounded-2xl shadow-2xl p-4 flex items-start gap-3">
            <div
              className={`mt-0.5 shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                toast.variant === "warning"
                  ? "bg-amber-500/20 text-amber-300"
                  : "bg-[#C9972B]/20 text-[#F5E8C2]"
              }`}
            >
              {toast.variant === "warning" ? (
                <AlertTriangle className="w-4 h-4" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-[#C9972B]" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#F5E8C2]">
                {toast.title}
              </p>
              <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                {toast.message}
              </p>
            </div>
            <button
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="text-slate-400 hover:text-white transition-colors p-0.5 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
