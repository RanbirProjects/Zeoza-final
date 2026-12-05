import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  title: "ZeOza | Smarter Recovery. Stronger Relationships.",
  description: "Debt collection, loan recovery, telecalling, customer support and financial process outsourcing for banks, NBFCs, fintechs and lenders.",
  icons: { icon: "/logo.png" },
};
export const viewport: Viewport = { themeColor: "#0A1428" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
