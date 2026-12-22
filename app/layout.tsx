import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "../lib/seo";
import "./globals.css";

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export const metadata: Metadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  title: {
    default: "Darul Furqan Hifz & Thajveed Academy | Koppam, Kerala",
    template: "%s | Darul Furqan Academy",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  category: "education",
  keywords: [
    "Darul Furqan",
    "Hifz academy in Koppam",
    "Quran academy in Palakkad",
    "Tajweed classes in Kerala",
    "Hifzul Quran",
    "Quran memorisation",
    "Kerala State Syllabus",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    title: "Darul Furqan Hifz & Thajveed Academy | Koppam, Kerala",
    description: SITE_DESCRIPTION,
    ...(SITE_URL ? { url: SITE_URL } : {}),
  },
  twitter: {
    card: "summary",
    title: "Darul Furqan Hifz & Thajveed Academy",
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const academyStructuredData = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "School"],
  name: SITE_NAME,
  alternateName: ["Darul Furqan Academy", "Darul Furqan Hifz and Thajveed Academy"],
  description: SITE_DESCRIPTION,
  foundingDate: "2026",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Karinganad",
    addressLocality: "Koppam",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  telephone: ["+91 99468 78029", "+91 73060 16691"],
  areaServed: [
    { "@type": "Place", name: "Karinganad" },
    { "@type": "Place", name: "Koppam" },
    { "@type": "AdministrativeArea", name: "Palakkad district" },
    { "@type": "AdministrativeArea", name: "Kerala" },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91 99468 78029",
      contactType: "admissions and general enquiries",
      availableLanguage: ["Malayalam", "English"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+91 73060 16691",
      contactType: "admissions and general enquiries",
      availableLanguage: ["Malayalam", "English"],
    },
  ],
  knowsAbout: ["Hifzul Quran", "Quran memorisation", "Tajweed", "Makharij", "Kerala State Syllabus"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Academy programmes",
    itemListElement: [
      { "@type": "Course", name: "Hifzul Quran" },
      { "@type": "Course", name: "Quran Tajweed" },
      { "@type": "EducationalOccupationalProgram", name: "School education alongside Hifz" },
    ],
  },
  ...(SITE_URL ? { url: SITE_URL } : {}),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(academyStructuredData).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
