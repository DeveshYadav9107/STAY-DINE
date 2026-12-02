import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { GavoraProvider } from "@/context/GavoraContext";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  title: "GAVORA STAY & DINE | Trust-First Luxury Hospitality in Uttarakhand",
  description:
    "See the real stay. Know the real price. Book with confidence. Curated Uttarakhand sanctuaries, heritage estates, boutique hotels, and fine dining.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-[#FAF6EE] text-[#071A3A] antialiased selection:bg-[#F5E8C2] selection:text-[#071A3A]">
        <GavoraProvider>{children}</GavoraProvider>
      </body>
    </html>
  );
}
