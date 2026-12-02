"use client";

import React from "react";
import { useGavora } from "@/context/GavoraContext";
import CustomerNavbar from "@/components/customer/CustomerNavbar";
import HeroSearch from "@/components/customer/HeroSearch";
import TrustStrip from "@/components/customer/TrustStrip";
import PropertyListings from "@/components/customer/PropertyListings";
import PropertyDetailModal from "@/components/customer/PropertyDetailModal";
import MyBookingsDrawer from "@/components/customer/MyBookingsDrawer";
import CustomerFooter from "@/components/customer/CustomerFooter";

export default function CustomerView() {
  const { searchFilters } = useGavora();
  const heroSyncKey = `${searchFilters.destination}-${searchFilters.checkIn}-${searchFilters.checkOut}-${searchFilters.guests}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <CustomerNavbar />
      <main className="flex-1">
        <HeroSearch key={heroSyncKey} />
        <TrustStrip />
        <PropertyListings />
      </main>
      <CustomerFooter />
      <PropertyDetailModal />
      <MyBookingsDrawer />
    </div>
  );
}
