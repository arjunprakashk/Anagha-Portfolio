import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Anagha K — Senior Graphic Designer",
  description: "Portfolio & Resume of Anagha K. Specialized in brand identity, packaging dielines, editorial layouts, and visual design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} antialiased bg-[#F6F6F6] text-[#111111]`}>
        {children}
      </body>
    </html>
  );
}
