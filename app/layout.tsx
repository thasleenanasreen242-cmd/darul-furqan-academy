import type { Metadata } from "next";
import "./globals.css";
import AcademyScene from "./components/3d/AcademyScene";

export const metadata: Metadata = {
  title: "Darul Furqan | Hifz & Tajweed Academy",
  description: "A dedicated Quranic learning journey where Hifz begins with the beauty and precision of Tajweed, alongside regular school education.",
  applicationName: "Darul Furqan Hifz and Thajveed Academy",
  keywords: ["Darul Furqan", "Hifz", "Tajweed", "Quran Academy", "Kerala"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AcademyScene />
        <div className="site-content">{children}</div>
      </body>
    </html>
  );
}
