import type { Metadata } from "next";

export const SITE_NAME = "Darul Furqan Hifz and Thajveed Academy";
export const SITE_DESCRIPTION =
  "A boys' Hifz and Tajweed academy in Karinganad, Koppam, Palakkad, Kerala, offering a five-year Quran memorisation programme alongside Kerala State Syllabus school education.";

/**
 * Use the custom production URL when configured. Vercel provides
 * VERCEL_PROJECT_PRODUCTION_URL for the project's stable production domain.
 * No domain is guessed when neither value is available.
 */
function resolveSiteUrl(): string | undefined {
  const customUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercelProductionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const candidate = customUrl || (vercelProductionDomain ? `https://${vercelProductionDomain}` : undefined);

  if (!candidate) return undefined;

  try {
    const url = new URL(candidate);
    return url.origin;
  } catch {
    return undefined;
  }
}

export const SITE_URL = resolveSiteUrl();

const coreKeywords = [
  "Darul Furqan Hifz and Thajveed Academy",
  "Hifz academy in Koppam",
  "Quran academy near Karinganad",
  "Hifz and Tajweed academy Palakkad district",
  "boys Quran memorisation academy Koppam",
  "Islamic education Koppam Kerala",
  "Quran Hifz admission Palakkad",
  "Tajweed learning Karinganad",
  "Quran academy in Palakkad",
  "Tajweed academy in Kerala",
  "Quran memorisation for boys",
  "Hifzul Quran",
  "Tajweed",
  "Karinganad",
  "Koppam",
  "Palakkad",
  "Kerala",
];

type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
};

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageSeoInput): Metadata {
  const canonicalUrl = SITE_URL ? new URL(path, SITE_URL).toString() : undefined;

  return {
    title,
    description,
    keywords: [...new Set([...coreKeywords, ...keywords])],
    alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
    openGraph: {
      title,
      description,
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}
