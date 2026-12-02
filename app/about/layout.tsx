import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";
import { PERSON_ID, SITE_DESCRIPTION } from "@/lib/entity";

export const metadata: Metadata = {
  title: "Professional profile",
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: "Francisco Lourenço | Marketing, Growth & Operations Executive",
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/about`,
    type: "website",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/about#profile`,
    url: `${SITE_URL}/about`,
    name: "Francisco Lourenço",
    description: SITE_DESCRIPTION,
    inLanguage: "en",
    dateModified: "2026-11-30T00:00:00Z",
    mainEntity: { "@id": PERSON_ID },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
