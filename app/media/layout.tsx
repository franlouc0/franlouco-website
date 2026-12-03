import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";
import { PERSON_ID } from "@/lib/entity";
import { MEDIA_DESCRIPTION } from "@/lib/media-kit";

const title = "Media Kit & Speaker Profile";
const pageUrl = `${SITE_URL}/media`;

export const metadata: Metadata = {
  title,
  description: MEDIA_DESCRIPTION,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Francisco Lourenço - Executive Media Kit",
    description: "Official biographies, selected professional experience, speaking topics and media resources.",
    url: pageUrl,
    type: "website",
    images: [{ url: `${SITE_URL}/opengraph-image2.png`, width: 1200, height: 800, alt: "Francisco Lourenço" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Francisco Lourenço - Executive Media Kit",
    description: "Official biographies, selected professional experience, speaking topics and media resources.",
    images: [`${SITE_URL}/opengraph-image2.png`],
  },
};

export default function MediaLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: title,
    description: MEDIA_DESCRIPTION,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": PERSON_ID },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
