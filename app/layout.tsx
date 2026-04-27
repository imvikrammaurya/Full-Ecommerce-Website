import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const trebuchet = localFont({
  src: "../fonts/trebuc.ttf",
  variable: "--font-trebuchet",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | E-commerce Website",
    default: "Virkam E-commerce Website",
  },
  description:
    "Vikram online store is a leading e-commerce platform offering a wide range of products, including electronics, fashion, home goods, and more. With a user-friendly interface and secure payment options, we provide a seamless shopping experience for customers worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={`${trebuchet.variable} antialiased`}>{children}</body>
    </html>
  );
}
