// app/layout.tsx
import type { Metadata } from "next";
import { Inter, Roboto_Condensed } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

// Subheadings & Body font
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600"], // Add weights as needed
  variable: "--font-inter",
});

// Headings font
const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-roboto-condensed",
});

export const metadata: Metadata = {
  title: "Landing Page Project",
  description: "Fully responsive landing page built with Next.js and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          inter.variable,
          robotoCondensed.variable
        )}
        suppressHydrationWarning={true}
      >
        {children}
      </body>
    </html>
  );
}