# GAVORA STAY & DINE

> *"See the real stay. Know the real price. Book with confidence."*

An interactive clickable prototype for **GAVORA STAY & DINE**, a trust-first luxury hospitality and travel booking startup based in Uttarakhand, India.

## Features

- **Global Demo Role Switcher**: Switch in one click between **Customer Website**, **Partner Dashboard (Hotel Owner)**, and **Admin Panel (GAVORA HQ)** with live synchronized state via React Context (`GavoraContext`).
- **Customer Website**: Destination, date, and guest search; property type, budget, and Verified Video filters; photo gallery & interactive property walkthrough video tour; transparent INR (`₹`) price breakdown (12% GST, `₹0` hidden fees); Razorpay-style checkout flow; and My Bookings drawer with cancellation requests.
- **Partner Dashboard**: Live revenue, active bookings, inventory, and rating KPIs; inline tariff editing; live `Available` / `Sold Out` room toggles; Add New Property submission form; and bookings report table.
- **Admin Panel (GAVORA HQ)**: Platform GMV & 12% commission KPIs; Property Approval Queue (`Approve` / `Reject`); Bookings, Commissions & Cancellation Resolution ledger; and destination/revenue split analytics.

## Tech Stack

- **Framework**: Next.js (App Router, pure JavaScript)
- **Styling**: Tailwind CSS
- **Icons**: `lucide-react`
- **Typography**: `Playfair Display` & `Plus Jakarta Sans`

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.
