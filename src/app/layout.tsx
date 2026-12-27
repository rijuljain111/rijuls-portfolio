import type { Metadata } from "next";
import "./globals.css";
import { ByokKeyBar } from "@/components/ByokKeyBar";

export const metadata: Metadata = {
  title: "Rijul's Portfolio | Computer Science × Bioscience",
  description:
    "Rijul's Portfolio — Interactive 3D showcase of Rijul Jain, 1st Year (Sem 2) Computer Science & Bioscience builder at Uka Tarsadia University, multi-sport athlete, and aspiring international PhD researcher.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
        <ByokKeyBar />
      </body>
    </html>
  );
}
