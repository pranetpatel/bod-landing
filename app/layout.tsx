import type { Metadata } from "next";
import { Geist, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "BOS — Business Orchestration System for Agencies",
  description: "Your agency runs on 6 tools. None of them talk to each other. BOS replaces the chaos with one intelligent system that turns intent into execution.",
  keywords: ["agency software", "business orchestration", "agency tools", "project management", "agency automation"],
  openGraph: {
    title: "BOS — Business Orchestration System",
    description: "One intelligent system that turns intent into execution. Built for digital agencies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${spaceGrotesk.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col" style={{ background: "#000000" }}>{children}</body>
    </html>
  );
}
