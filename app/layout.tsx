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
        <a
          className="academy-whatsapp-float"
          href="https://wa.me/919946878029?text=Assalamu%20Alaikum.%20I%20would%20like%20to%20know%20more%20about%20Darul%20Furqan%20Hifz%20and%20Thajveed%20Academy."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Darul Furqan on WhatsApp (opens in a new tab)"
          title="Chat with us on WhatsApp"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
            <path d="M12 2a9.8 9.8 0 0 0-8.45 14.77L2 22l5.36-1.41A9.8 9.8 0 1 0 12 2zm0 17.8a8 8 0 0 1-4.08-1.12l-.37-.22-2.72.72.79-2.65-.24-.39A8 8 0 1 1 12 19.8z"/>
            <path d="M9.17 7.1c-.18-.43-.36-.44-.54-.44h-.47c-.2 0-.52.07-.79.37-.27.3-1.03 1.01-1.03 2.47 0 1.45 1.06 2.85 1.21 3.05.15.2 2.09 3.28 5.06 4.46 2.47.97 2.98.78 3.51.73.54-.05 1.74-.71 1.98-1.4.25-.69.25-1.28.17-1.4-.07-.13-.27-.2-.56-.35l-1.85-.88c-.27-.1-.47-.15-.66.15-.2.3-.77.96-.94 1.16-.17.2-.34.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.44-.52.15-.17.2-.3.3-.49.1-.2.05-.37-.02-.52-.07-.15-.66-1.61-.92-2.2z"/>
          </svg>
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(academyStructuredData).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
