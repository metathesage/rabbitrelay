import type { Metadata } from "next";
import { Geist, Inter, Poppins } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Navigation from "@/components/Navigation";
import Background from "@/components/Background";
import FloatingGlassElements from "@/components/FloatingGlassElements";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RabbitRelay - LoFi Tokyo Portal for MegaETH",
  description: "Your surreal gateway to MegaETH - featuring AI picks, badges, and gamified DeFi exploration",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${inter.variable} ${poppins.variable} antialiased`}
      >
        <Providers>
          <Background />
          <FloatingGlassElements />
          <Navigation />
          <main className="pt-16 min-h-screen relative z-10">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
