import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { GavoraProvider } from "@/context/GavoraContext";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  title: "GAVORA STAY & DINE | Luxury Curated Hospitality in Uttarakhand",
  description:
    "See the real stay. Know the real price. Book with confidence. Curated luxury resorts, heritage villas, boutique hotels, and fine dining across Uttarakhand.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-[#F8FAFC] text-[#071A3A] antialiased selection:bg-[#F5E8C2] selection:text-[#071A3A]">
        <GavoraProvider>{children}</GavoraProvider>
      </body>
    </html>
  );
}
