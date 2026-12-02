export function formatINR(amount) {
  const num = Number(amount);
  if (Number.isNaN(num)) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(num));
}

export function calculateNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 2;
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 2;
  const diffMs = end.getTime() - start.getTime();
  const days = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return days > 0 ? days : 1;
}

export function calculateBookingBreakdown(nightlyPrice, nights) {
  const validPrice = Math.max(0, Number(nightlyPrice) || 0);
  const validNights = Math.max(1, Number(nights) || 1);
  const baseAmount = validPrice * validNights;
  const gstAmount = Math.round(baseAmount * 0.12);
  const platformHiddenFee = 0;
  const totalAmount = baseAmount + gstAmount + platformHiddenFee;
  const gavoraCommission = Math.round(totalAmount * 0.12);
  const partnerPayout = totalAmount - gavoraCommission;

  return {
    nightlyPrice: validPrice,
    nights: validNights,
    baseAmount,
    gstAmount,
    platformHiddenFee,
    totalAmount,
    gavoraCommission,
    partnerPayout,
  };
}

export function formatDateRange(checkIn, checkOut) {
  if (!checkIn || !checkOut) return "Flexible Dates";
  const opts = { day: "2-digit", month: "short" };
  const s = new Date(checkIn);
  const e = new Date(checkOut);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) {
    return `${checkIn} – ${checkOut}`;
  }
  return `${s.toLocaleDateString("en-IN", opts)} – ${e.toLocaleDateString("en-IN", opts)}`;
}
