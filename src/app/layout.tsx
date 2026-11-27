import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Piezowabe Energy Pvt. Ltd. | Solar & EV Solutions",
  description: "Explore rooftop solar, commercial solar, and EV charging solutions with Piezowabe Energy in Agra.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" id="top">
      <body className="min-h-full flex flex-col text-[#172b40] antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
