import type { Metadata } from "next";
import {
  Archivo,
  JetBrains_Mono,
  Oswald,
  Inter,
  Space_Mono,
} from "next/font/google";
import "./globals.css";

// Landing page fonts (unchanged)
const display = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
});

// Dark app fonts
const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-inter",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  title: "RIDDIM — The Riddim Culture Database",
  description:
    "One beat. Dozens of artistes. The complete dancehall riddim database — every cut, every producer, every stream count. DSP-linked. Free. No sign-up.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${display.variable} ${mono.variable} ${oswald.variable} ${inter.variable} ${spaceMono.variable} font-mono antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
