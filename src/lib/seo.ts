import type { Metadata } from "next";
import { site } from "@/lib/config";

export function createMetadata(
  title: string,
  description: string,
  path = "/",
): Metadata {
  const canonical = `${site.siteUrl}${path}`;

  return {
    metadataBase: new URL(site.siteUrl),
    title,
    description,
    alternates: { canonical },
    robots: site.allowIndexing
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonical,
      siteName: site.name,
      title,
      description,
      images: [
        {
          url: site.ogImage,
          width: 1200,
          height: 630,
          alt: "Dentist and patient smiling during a dental checkup",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [site.ogImage],
    },
    applicationName: site.name,
    authors: [{ name: site.name }],
  };
}
