"use client";

import React from "react";
import { useGavora } from "@/context/GavoraContext";
import RoleSwitcherBar from "@/components/RoleSwitcherBar";
import ToastBanner from "@/components/ToastBanner";
import CustomerView from "@/components/customer/CustomerView";
import PartnerDashboard from "@/components/partner/PartnerDashboard";
import AdminDashboard from "@/components/admin/AdminDashboard";

export default function HomePage() {
  const { activeRole } = useGavora();

  return (
    <div className="min-h-screen flex flex-col">
      <RoleSwitcherBar />

      {activeRole === "customer" && <CustomerView />}
      {activeRole === "partner" && <PartnerDashboard />}
      {activeRole === "admin" && <AdminDashboard />}

      <ToastBanner />
    </div>
  );
}
