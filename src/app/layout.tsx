import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Techno Dorbit — Websites, Apps & Digital Systems",
  description:
    "Techno Dorbit crafts high-craft websites, mobile applications, CRM/ERP platforms, SEO, graphic design, animated videos, and WordPress & Shopify stores.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <body
        className="min-h-screen bg-[#070B13] text-[#F4F8FF] antialiased"
        suppressHydrationWarning
      >
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
