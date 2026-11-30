import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Piezowabe Energy | Powering the Future with Every Step",
  description:
    "Innovative clean energy solutions through solar and piezoelectric technologies. Transform sunlight and footsteps into sustainable power.",
  openGraph: {
    title: "Piezowabe Energy Pvt. Ltd.",
    description: "Innovative clean energy solutions through solar and piezoelectric technologies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" id="top">
      <head>
        <Script
          src="https://cdn.leadora.in/l.js"
          data-site="ls_CDqi8LeU3JBPRsi5"
          strategy="beforeInteractive"
        />
      </head>
      <body className={`${dmSans.variable} ${manrope.variable}`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
