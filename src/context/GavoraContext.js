"use client";

import React, { createContext, useContext, useState, useCallback, useMemo } from "react";
import {
  INITIAL_PROPERTIES,
  INITIAL_BOOKINGS,
  DEFAULT_IMAGE_BY_TYPE,
} from "@/data/mockData";
import { calculateBookingBreakdown, calculateNights } from "@/utils/formatters";

const GavoraContext = createContext(null);

export function GavoraProvider({ children }) {
  const [activeRole, setActiveRole] = useState("customer"); // "customer" | "partner" | "admin"
  const [properties, setProperties] = useState(INITIAL_PROPERTIES);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);

  const [searchFilters, setSearchFilters] = useState({
    destination: "All Uttarakhand",
    checkIn: "2026-12-18",
    checkOut: "2026-12-20",
    guests: 2,
    type: "All",
    budget: "all",
    verifiedVideoOnly: false,
  });

  const [selectedPropertyId, setSelectedPropertyId] = useState(null);
  const [isBookingsDrawerOpen, setIsBookingsDrawerOpen] = useState(false);
  const [isAddPropertyOpen, setIsAddPropertyOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((title, message, variant = "success") => {
    const id = Date.now();
    setToast({ id, title, message, variant });
    setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 4500);
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const updateSearchFilters = useCallback((updates) => {
    setSearchFilters((prev) => ({ ...prev, ...updates }));
  }, []);

  const resetFilters = useCallback(() => {
    setSearchFilters({
      destination: "All Uttarakhand",
      checkIn: "2026-12-18",
      checkOut: "2026-12-20",
      guests: 2,
      type: "All",
      budget: "all",
      verifiedVideoOnly: false,
    });
  }, []);

  const toggleRoomAvailability = useCallback(
    (propertyId, roomId) => {
      setProperties((prev) =>
        prev.map((prop) => {
          if (prop.id !== propertyId) return prop;
          const updatedRooms = prop.rooms.map((rm) =>
            rm.id === roomId ? { ...rm, isAvailable: !rm.isAvailable } : rm
          );
          return { ...prop, rooms: updatedRooms };
        })
      );
      showToast(
        "Inventory Updated",
        "Room availability synced live with Customer Website."
      );
    },
    [showToast]
  );

  const updateRoomPrice = useCallback(
    (propertyId, roomId, newPrice) => {
      const numericPrice = Math.max(500, Number(newPrice) || 0);
      setProperties((prev) =>
        prev.map((prop) => {
          if (prop.id !== propertyId) return prop;
          const updatedRooms = prop.rooms.map((rm) =>
            rm.id === roomId ? { ...rm, price: numericPrice } : rm
          );
          const lowestPrice = Math.min(...updatedRooms.map((r) => r.price));
          return {
            ...prop,
            rooms: updatedRooms,
            price: lowestPrice,
          };
        })
      );
      showToast(
        "Tariff Updated",
        "Nightly rate updated live across all GAVORA channels."
      );
    },
    [showToast]
  );

  const addPartnerProperty = useCallback(
    (form) => {
      const numericPrice = Math.max(1000, Number(form.price) || 6500);
      const id = `prop-${Date.now()}`;
      const fallbackImg =
        DEFAULT_IMAGE_BY_TYPE[form.type] || DEFAULT_IMAGE_BY_TYPE.Resort;
      const amenitiesList =
        typeof form.amenities === "string"
          ? form.amenities
              .split(",")
              .map((a) => a.trim())
              .filter(Boolean)
          : form.amenities || ["Himalayan View", "High-Speed Wi-Fi"];

      const newProp = {
        id,
        name: form.name.trim(),
        location: form.location,
        subLocation: form.subLocation?.trim() || `${form.location}, Uttarakhand`,
        type: form.type,
        price: numericPrice,
        rating: 4.8,
        reviewCount: 1,
        verifiedVideo: Boolean(form.verifiedVideo),
        videoDuration: form.verifiedVideo ? "01:50" : "",
        videoAuditor: form.verifiedVideo
          ? "Walkthrough Submitted · Pending Gavora Audit"
          : "Photo Verification Submitted",
        status: "pending",
        ownerName: form.ownerName?.trim() || "Gavora Verified Partner",
        submittedAt: "Just now",
        image: form.image?.trim() || fallbackImg,
        gallery: [form.image?.trim() || fallbackImg],
        description:
          form.description.trim() ||
          "Curated luxury sanctuary in Uttarakhand featuring transparent tariffs and direct host verification.",
        amenities:
          amenitiesList.length > 0
            ? amenitiesList
            : ["Himalayan View", "Breakfast Included", "High-Speed Wi-Fi"],
        rooms: [
          {
            id: `rm-${Date.now()}`,
            name: form.roomName?.trim() || "Signature Sanctuary Suite",
            size: "480 sq.ft · Verified Layout",
            price: numericPrice,
            availableCount: Number(form.availableCount) || 4,
            isAvailable: true,
          },
        ],
      };

      setProperties((prev) => [newProp, ...prev]);
      showToast(
        "Property Submitted for Audit",
        `${newProp.name} has entered the GAVORA HQ Approval Queue.`
      );
      return newProp;
    },
    [showToast]
  );

  const approveProperty = useCallback(
    (propertyId) => {
      let approvedName = "";
      setProperties((prev) =>
        prev.map((prop) => {
          if (prop.id !== propertyId) return prop;
          approvedName = prop.name;
          return {
            ...prop,
            status: "approved",
            videoAuditor: prop.verifiedVideo
              ? "Verified by Gavora HQ · Live"
              : "Approved by Gavora HQ",
          };
        })
      );
      showToast(
        "Property Approved & Live",
        `${approvedName || "Property"} is now visible on the Customer Website.`
      );
    },
    [showToast]
  );

  const rejectProperty = useCallback(
    (propertyId) => {
      let rejectedName = "";
      setProperties((prev) =>
        prev.map((prop) => {
          if (prop.id !== propertyId) return prop;
          rejectedName = prop.name;
          return { ...prop, status: "rejected" };
        })
      );
      showToast(
        "Submission Declined",
        `${rejectedName || "Property"} moved out of active review queue.`,
        "warning"
      );
    },
    [showToast]
  );

  const createBooking = useCallback(
    ({
      propertyId,
      roomId,
      guestName,
      guestEmail,
      checkIn,
      checkOut,
      guests,
      paymentMethod,
    }) => {
      const targetProp = properties.find((p) => p.id === propertyId);
      if (!targetProp) return null;
      const targetRoom =
        targetProp.rooms.find((r) => r.id === roomId) || targetProp.rooms[0];
      if (!targetRoom) return null;

      const nights = calculateNights(checkIn, checkOut);
      const breakdown = calculateBookingBreakdown(targetRoom.price, nights);
      const randomNum = Math.floor(5000 + Math.random() * 4900);
      const bookingId = `GAV-2026-${randomNum}`;

      const newBooking = {
        id: bookingId,
        propertyId: targetProp.id,
        propertyName: targetProp.name,
        location: targetProp.location,
        roomId: targetRoom.id,
        roomName: targetRoom.name,
        guestName: guestName?.trim() || "Guest Traveler",
        guestEmail: guestEmail?.trim() || "guest@gavora.in",
        checkIn,
        checkOut,
        nights,
        guests: Number(guests) || 2,
        nightlyPrice: breakdown.nightlyPrice,
        baseAmount: breakdown.baseAmount,
        gstAmount: breakdown.gstAmount,
        platformHiddenFee: breakdown.platformHiddenFee,
        totalAmount: breakdown.totalAmount,
        gavoraCommission: breakdown.gavoraCommission,
        partnerPayout: breakdown.partnerPayout,
        paymentMethod: paymentMethod || "UPI",
        status: "Confirmed",
        createdAt: "Just now",
        isCurrentUser: true,
      };

      setBookings((prev) => [newBooking, ...prev]);

      setProperties((prev) =>
        prev.map((prop) => {
          if (prop.id !== propertyId) return prop;
          return {
            ...prop,
            rooms: prop.rooms.map((rm) => {
              if (rm.id !== targetRoom.id) return rm;
              const nextCount = Math.max(0, rm.availableCount - 1);
              return {
                ...rm,
                availableCount: nextCount,
                isAvailable: nextCount > 0 ? rm.isAvailable : false,
              };
            }),
          };
        })
      );

      showToast(
        "Booking Confirmed!",
        `ID ${bookingId} · ${targetProp.name} reserved transparently.`
      );
      return newBooking;
    },
    [properties, showToast]
  );

  const requestCancellation = useCallback(
    (bookingId) => {
      setBookings((prev) =>
        prev.map((b) =>
          b.id === bookingId ? { ...b, status: "Cancellation Requested" } : b
        )
      );
      showToast(
        "Cancellation Requested",
        `Request logged for ${bookingId}. GAVORA HQ & Partner notified.`,
        "warning"
      );
    },
    [showToast]
  );

  const resolveCancellation = useCallback(
    (bookingId, action) => {
      const target = bookings.find((b) => b.id === bookingId);
      setBookings((prev) =>
        prev.map((b) => {
          if (b.id !== bookingId) return b;
          return {
            ...b,
            status:
              action === "approve_refund"
                ? "Cancelled & Refunded"
                : "Confirmed",
          };
        })
      );

      if (action === "approve_refund" && target) {
        setProperties((prev) =>
          prev.map((prop) => {
            if (prop.id !== target.propertyId) return prop;
            return {
              ...prop,
              rooms: prop.rooms.map((rm) =>
                rm.id === target.roomId
                  ? {
                      ...rm,
                      availableCount: rm.availableCount + 1,
                      isAvailable: true,
                    }
                  : rm
              ),
            };
          })
        );
      }

      showToast(
        action === "approve_refund" ? "Refund Processed" : "Booking Retained",
        action === "approve_refund"
          ? `Full refund initiated for ${bookingId} and room inventory restored.`
          : `Cancellation declined; ${bookingId} remains Confirmed.`
      );
    },
    [bookings, showToast]
  );

  const approvedProperties = useMemo(
    () => properties.filter((p) => p.status === "approved"),
    [properties]
  );

  const pendingProperties = useMemo(
    () => properties.filter((p) => p.status === "pending"),
    [properties]
  );

  const customerBookings = useMemo(
    () => bookings.filter((b) => b.isCurrentUser),
    [bookings]
  );

  const selectedProperty = useMemo(
    () => properties.find((p) => p.id === selectedPropertyId) || null,
    [properties, selectedPropertyId]
  );

  const value = {
    activeRole,
    setActiveRole,
    properties,
    approvedProperties,
    pendingProperties,
    bookings,
    customerBookings,
    searchFilters,
    updateSearchFilters,
    resetFilters,
    selectedProperty,
    selectedPropertyId,
    setSelectedPropertyId,
    isBookingsDrawerOpen,
    setIsBookingsDrawerOpen,
    isAddPropertyOpen,
    setIsAddPropertyOpen,
    toggleRoomAvailability,
    updateRoomPrice,
    addPartnerProperty,
    approveProperty,
    rejectProperty,
    createBooking,
    requestCancellation,
    resolveCancellation,
    toast,
    showToast,
    dismissToast,
  };

  return (
    <GavoraContext.Provider value={value}>{children}</GavoraContext.Provider>
  );
}

export function useGavora() {
  const ctx = useContext(GavoraContext);
  if (!ctx) {
    throw new Error("useGavora must be used inside GavoraProvider");
  }
  return ctx;
}
