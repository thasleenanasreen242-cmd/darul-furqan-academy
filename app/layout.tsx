import type { Metadata } from "next";
import "./globals.css";

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export const metadata: Metadata = {
  title: "Darul Furqan | Hifz & Tajweed Academy",
  description: "A dedicated Quranic learning journey where Hifz begins with the beauty and precision of Tajweed, alongside regular school education.",
  applicationName: "Darul Furqan Hifz and Thajveed Academy",
  keywords: ["Darul Furqan", "Hifz", "Tajweed", "Quran Academy", "Kerala"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
