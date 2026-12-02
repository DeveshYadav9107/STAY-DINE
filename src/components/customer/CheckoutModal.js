"use client";

import React, { useState } from "react";
import {
  X,
  ShieldCheck,
  Smartphone,
  CreditCard,
  Landmark,
  CheckCircle2,
  Loader2,
  Lock,
  CalendarCheck,
} from "lucide-react";
import { useGavora } from "@/context/GavoraContext";
import { formatINR, formatDateRange } from "@/utils/formatters";

export default function CheckoutModal({ checkoutData, onClose, onDone }) {
  const { createBooking, setIsBookingsDrawerOpen } = useGavora();

  const [paymentTab, setPaymentTab] = useState("UPI"); // "UPI" | "Card" | "NetBanking"
  const [guestName, setGuestName] = useState("Aarav Malhotra");
  const [guestEmail, setGuestEmail] = useState("aarav.malhotra@example.in");
  const [upiId, setUpiId] = useState("aarav@okhdfcbank");
  const [selectedBank, setSelectedBank] = useState("HDFC Bank");
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const { property, room, checkIn, checkOut, guests, breakdown } = checkoutData;

  const handleConfirmPayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    const paymentLabel =
      paymentTab === "UPI"
        ? `UPI (${upiId || "Verified"})`
        : paymentTab === "Card"
        ? "Credit / Debit Card"
        : `${selectedBank} NetBanking`;

    setTimeout(() => {
      const created = createBooking({
        propertyId: property.id,
        roomId: room.id,
        guestName,
        guestEmail,
        checkIn,
        checkOut,
        guests,
        paymentMethod: paymentLabel,
      });
      setIsProcessing(false);
      setConfirmedBooking(created);
    }, 550);
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-[#071A3A]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Secure Gavora Checkout"
    >
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-[#C9972B]/50 overflow-hidden my-auto">
        {/* Razorpay-style Header */}
        <div className="bg-[#071A3A] text-white px-6 py-4 flex items-center justify-between border-b border-[#C9972B]/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#C9972B] text-[#071A3A] flex items-center justify-center font-serif-luxury font-bold text-lg">
              G
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#F5E8C2]">
                GAVORA Secure Pay
              </div>
              <div className="text-xs text-slate-300 truncate max-w-[230px]">
                {property.name}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-[10px] text-slate-300 uppercase">Payable</div>
              <div className="text-base font-bold text-[#F5E8C2]">
                {formatINR(breakdown.totalAmount)}
              </div>
            </div>
            {!confirmedBooking && (
              <button
                onClick={onClose}
                aria-label="Close checkout"
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {confirmedBooking ? (
          /* Instant Booking Confirmation Receipt */
          <div className="p-6 sm:p-7 text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#F5E8C2] text-[#071A3A] text-[11px] font-bold uppercase tracking-wider">
                Booking Confirmed
              </span>
              <h3 className="font-serif-luxury text-2xl font-semibold text-[#071A3A] mt-2">
                Your Uttarakhand Stay is Reserved
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Receipt synced live with Partner Dashboard &amp; GAVORA HQ Ledger.
              </p>
            </div>

            <div className="bg-[#F8FAFC] rounded-xl border border-slate-200 p-4 text-left space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Booking ID</span>
                <span className="font-mono font-bold text-[#071A3A]">
                  {confirmedBooking.id}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Property</span>
                <span className="font-semibold text-[#071A3A]">
                  {confirmedBooking.propertyName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Room / Table</span>
                <span className="font-medium text-slate-800">
                  {confirmedBooking.roomName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Dates</span>
                <span className="font-medium text-slate-800">
                  {formatDateRange(
                    confirmedBooking.checkIn,
                    confirmedBooking.checkOut
                  )}{" "}
                  ({confirmedBooking.nights}{" "}
                  {confirmedBooking.nights === 1 ? "night" : "nights"})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Guest</span>
                <span className="font-medium text-slate-800">
                  {confirmedBooking.guestName}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-bold text-[#071A3A]">
                <span>Total Paid (incl. 12% GST)</span>
                <span>{formatINR(confirmedBooking.totalAmount)}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  onDone();
                  setIsBookingsDrawerOpen(true);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#071A3A] text-[#F5E8C2] text-sm font-semibold hover:bg-[#0F2B5B] transition-colors cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4 text-[#C9972B]" />
                <span>View in My Bookings</span>
              </button>
              <button
                onClick={onDone}
                className="flex-1 py-3 px-4 rounded-xl border border-slate-300 text-sm font-semibold text-[#071A3A] hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          </div>
        ) : (
          /* Payment Form */
          <form onSubmit={handleConfirmPayment} className="p-6 space-y-5">
            {/* Guest Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Primary Guest Name
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-[#071A3A] focus:outline-none focus:border-[#C9972B]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Confirmation Email
                </label>
                <input
                  type="email"
                  required
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-[#071A3A] focus:outline-none focus:border-[#C9972B]"
                />
              </div>
            </div>

            {/* Payment Tabs */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Select Payment Method
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "UPI", label: "UPI", icon: Smartphone },
                  { id: "Card", label: "Card", icon: CreditCard },
                  { id: "NetBanking", label: "NetBanking", icon: Landmark },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = paymentTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPaymentTab(tab.id)}
                      className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? "bg-[#071A3A] text-[#F5E8C2] border-[#071A3A]"
                          : "bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-[#C9972B]/60"
                      }`}
                    >
                      <Icon className="w-4 h-4 text-[#C9972B]" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Method-specific Inputs */}
            {paymentTab === "UPI" && (
              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-semibold text-[#071A3A]">
                    GPay
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-semibold text-[#071A3A]">
                    PhonePe
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-semibold text-[#071A3A]">
                    BHIM UPI
                  </span>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Enter UPI ID
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="name@okbank"
                    className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-sm text-[#071A3A] focus:outline-none focus:border-[#C9972B]"
                  />
                </div>
              </div>
            )}

            {paymentTab === "Card" && (
              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-slate-200 space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Card Number (Demo)
                  </label>
                  <input
                    type="text"
                    defaultValue="4532 •••• •••• 8841"
                    className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-sm text-[#071A3A] focus:outline-none focus:border-[#C9972B]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Expiry
                    </label>
                    <input
                      type="text"
                      defaultValue="09/29"
                      className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-sm text-[#071A3A]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      CVV
                    </label>
                    <input
                      type="password"
                      defaultValue="123"
                      className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-sm text-[#071A3A]"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentTab === "NetBanking" && (
              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-slate-200">
                <label className="block text-[11px] font-semibold text-slate-600 mb-2">
                  Choose Preferred Bank
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {["HDFC Bank", "ICICI Bank", "State Bank of India", "Axis Bank"].map(
                    (bank) => (
                      <button
                        key={bank}
                        type="button"
                        onClick={() => setSelectedBank(bank)}
                        className={`py-2 px-3 rounded-lg text-xs font-semibold border text-left transition-all cursor-pointer ${
                          selectedBank === bank
                            ? "bg-white border-[#C9972B] text-[#071A3A] ring-1 ring-[#C9972B]"
                            : "bg-white/70 border-slate-200 text-slate-600"
                        }`}
                      >
                        {bank}
                      </button>
                    )
                  )}
                </div>
              </div>
            )}

            {/* Confirm Button */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-3.5 px-5 rounded-xl bg-[#C9972B] hover:bg-[#b58622] text-[#071A3A] font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#C9972B]/25 transition-all cursor-pointer disabled:opacity-70"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Securing Reservation...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>
                    Confirm Payment · {formatINR(breakdown.totalAmount)}
                  </span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C9972B]" />
              <span>256-bit Encrypted Mock Checkout · ₹0 Convenience Fee</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
