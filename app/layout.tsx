import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import Footer from "./footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Biggs Pools | Pool & Hot Tub Living Kokomo Indiana",
  description:
    "Find inspiration for swimming pools, hot tubs, and outdoor living with Biggs Pools. Serving Kokomo, Indianpolis Indiana and surrounding areas, we specialize in creating beautiful backyard spaces for relaxation and enjoyment.765-480-6924",
  icons: {
    icon: "/Pool%20Pics/biggslogo1.jpeg",
  },
  other: {
    "google-adsense-account": "ca-pub-9010673095620975",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Footer />
        <Script
          async
          crossOrigin="anonymous"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9010673095620975"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
