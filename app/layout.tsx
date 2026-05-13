import type { Metadata } from "next";
import { Arvo, Bitter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Arvo({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const body = Bitter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Tire King Auto Repair — South Sacramento's Enthusiast Tire, Wheel & Suspension Shop",
  description:
    "Tire and wheel specialist plus lift kits, lowering kits, coilovers, and air suspension on Power Inn Road. Moe and the team. 5.0★ from 21 reviews.",
  openGraph: {
    title: "Tire King Auto Repair — Power Inn Road, South Sacramento",
    description:
      "Tires, wheels, alignment, brakes, lift kits, lowering kits, coilovers, air suspension.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="min-h-[100dvh] antialiased">{children}</body>
    </html>
  );
}
