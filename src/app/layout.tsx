import "@/styles/globals.css";

import { type Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/sonner"

import { TRPCReactProvider } from "@/trpc/react";
import Footer from "./_components/Footer";
import NavBar from "./_components/NavBar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const siteUrl = "https://bhumi.ngo";

export const metadata: Metadata = {
  title: {
    default: "Bhumi NGO — Empowering Children & Youth Across India",
    template: "%s | Bhumi NGO",
  },
  description:
    "Bhumi is one of India's largest volunteer-driven NGOs focused on education, environment, and empowering underprivileged children and youth.",
  keywords: [
    "Bhumi NGO",
    "volunteer India",
    "education NGO",
    "children empowerment",
    "youth development India",
    "donate education",
    "nonprofit India",
  ],
  authors: [{ name: "Bhumi NGO", url: siteUrl }],
  creator: "Bhumi NGO",
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Bhumi NGO",
    title: "Bhumi NGO — Empowering Children & Youth Across India",
    description:
      "Join 12,000+ volunteers making a difference. Bhumi provides quality education and development programs for underprivileged children across India.",
    images: [
      {
        url: "/welcome.svg",
        width: 1200,
        height: 630,
        alt: "Bhumi NGO — Volunteer, Lead, Inspire",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhumi NGO — Empowering Children & Youth Across India",
    description:
      "Join 12,000+ volunteers making a difference. Bhumi provides quality education and development programs for underprivileged children across India.",
    images: ["/welcome.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: [
    { rel: "icon", url: "/favicon.ico" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">

      <body className={`font-sans ${inter.variable} p-4`}>
      <NavBar/>
      <Toaster />


        <TRPCReactProvider>{children}</TRPCReactProvider>
        <Footer/>
      </body>
    </html>
  );
}
