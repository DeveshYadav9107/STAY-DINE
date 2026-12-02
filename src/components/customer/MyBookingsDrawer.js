"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Calendar, MapPin, AlertCircle, CheckCircle2 } from "lucide-react";
import { useGavora } from "@/context/GavoraContext";
import { formatINR, formatDateRange } from "@/utils/formatters";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function MyBookingsDrawer() {
  const {
    isBookingsDrawerOpen,
    setIsBookingsDrawerOpen,
    customerBookings,
    requestCancellation,
  } = useGavora();

  const getStatusStyle = (status) => {
    if (status === "Confirmed") {
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    }
    if (status === "Cancellation Requested") {
      return "bg-amber-100 text-amber-800 border-amber-200";
    }
    return "bg-slate-100 text-slate-600 border-slate-200";
  };

  return (
    <AnimatePresence>
      {isBookingsDrawerOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[#041026]/70 backdrop-blur-xs flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="My Bookings"
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: LUXURY_EASE }}
            className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-[#C9972B]/35"
          >
            <div className="px-6 py-5 bg-[#071A3A] text-white flex items-center justify-between border-b border-[#C9972B]/35">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C9972B]">
                  Guest Concierge
                </span>
                <h2 className="font-serif-luxury text-2xl font-semibold text-[#F5E8C2]">
                  My Bookings ({customerBookings.length})
                </h2>
              </div>
              <button
                onClick={() => setIsBookingsDrawerOpen(false)}
                aria-label="Close bookings drawer"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#FAF6EE]">
              {customerBookings.length === 0 ? (
                <div className="bg-white rounded-2xl border border-[#071A3A]/10 p-8 text-center">
                  <p className="font-serif-luxury text-xl text-[#071A3A]">
                    No active bookings yet
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Select any Uttarakhand stay to experience our transparent
                    checkout.
                  </p>
                </div>
              ) : (
                customerBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="bg-white rounded-2xl border border-[#071A3A]/10 p-4 shadow-xs space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-[11px] font-bold text-[#C9972B]">
                          {booking.id}
                        </span>
                        <h3 className="font-serif-luxury text-lg font-semibold text-[#071A3A] mt-0.5">
                          {booking.propertyName}
                        </h3>
                      </div>
                      <span
                        className={`shrink-0 px-2.5 py-1 rounded-full border text-[11px] font-bold ${getStatusStyle(
                          booking.status
                        )}`}
                      >
                        {booking.status}
                      </span>
                    </div>

                    <div className="text-xs text-slate-600 space-y-1">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#C9972B]" />
                        <span>
                          {booking.location} · {booking.roomName}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#C9972B]" />
                        <span>
                          {formatDateRange(booking.checkIn, booking.checkOut)} (
                          {booking.nights}{" "}
                          {booking.nights === 1 ? "night" : "nights"})
                        </span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#071A3A]/8 flex items-center justify-between gap-3">
                      <div>
                        <span className="text-[11px] text-slate-500 block">
                          Total Paid (incl. 12% GST)
                        </span>
                        <span className="text-base font-bold text-[#071A3A]">
                          {formatINR(booking.totalAmount)}
                        </span>
                      </div>

                      {booking.status === "Confirmed" ? (
                        <button
                          onClick={() => requestCancellation(booking.id)}
                          className="px-3.5 py-2 rounded-full border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          Request Cancellation
                        </button>
                      ) : booking.status === "Cancellation Requested" ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>Pending HQ Approval</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Refunded</span>
                        </span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
