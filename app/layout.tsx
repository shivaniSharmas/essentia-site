import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

import { Navbar } from "@/components/Home/navbar";
import { SiteFooter } from "@/components/Home/site-footer";

export const metadata: Metadata = {
  title: "Essentia | Skin Wellness",
  description: "Thoughtful skincare and personalised treatments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f5f3ee] text-[#263a33]">
        <Navbar />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}