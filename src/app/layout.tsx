import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: {
    default: "Bonusankka – Compare Casino & Betting Bonuses",
    template: "%s | Bonusankka",
  },
  description: "Bonusankka helps you discover the best casino and sportsbook bonuses online.",
  metadataBase: new URL("https://bonusankka.example.com"),
  openGraph: {
    title: "Bonusankka – Compare Casino & Betting Bonuses",
    description:
      "Bonusankka helps you discover the best casino and sportsbook bonuses online.",
    siteName: "Bonusankka",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
