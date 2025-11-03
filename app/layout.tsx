import type { Metadata } from "next";
import { Geist, Geologica } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geologica = Geologica({
  variable: "--font-geologica",
  display: "swap",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Salesive | All-in-One Online Sales Automation Platform for Nigeria SMEs",
  description: "Salesive - All-in-One Online Sales Automation Platform for Nigeria SMEs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geologica.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
