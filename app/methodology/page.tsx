import type { Metadata } from "next";
import { MethodologyContent } from "@/components/methodology-content";
import { MethodologyShell } from "@/components/methodology-shell";
import { SITE_URL } from "@/lib/constants";
import { PERSON_ID } from "@/lib/entity";
import {
  METHODOLOGY_DEFINITION,
  METHODOLOGY_ENTRIES,
  METHODOLOGY_PUBLISHED,
  METHODOLOGY_TITLE,
  METHODOLOGY_URL,
} from "@/lib/methodology";

const description =
  "Original executive frameworks connecting business strategy, commercial growth, product development, operating capability and accountability.";
const socialDescription =
  "A practical executive approach supported by professional experience, original frameworks and 16 technology business editorials.";

export const metadata: Metadata = {
  title: METHODOLOGY_TITLE,
  description,
  authors: [{ name: "Francisco Lourenço" }],
  alternates: { canonical: `${SITE_URL}/methodology` },
  openGraph: {
    title: METHODOLOGY_TITLE,
    description: socialDescription,
    url: METHODOLOGY_URL,
    type: "website",
    locale: "en_GB",
    images: [
      {
        url: `${SITE_URL}/methodology/og.jpg`,
        width: 1200,
        height: 630,
        alt: "Five connected operating domains surrounding a central executive decision system.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: METHODOLOGY_TITLE,
    description: socialDescription,
    images: [`${SITE_URL}/methodology/og.jpg`],
  },
};

export default async function MethodologyPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; domain?: string | string[] }>;
}) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q : "";
  const domain = typeof params.domain === "string" ? params.domain : "all";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${METHODOLOGY_URL}#webpage`,
        url: METHODOLOGY_URL,
        name: METHODOLOGY_TITLE,
        description: METHODOLOGY_DEFINITION,
        inLanguage: "en-GB",
        datePublished: METHODOLOGY_PUBLISHED,
        dateModified: METHODOLOGY_PUBLISHED,
        author: { "@id": PERSON_ID },
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${METHODOLOGY_URL}#framework-library` },
        primaryImageOfPage: `${SITE_URL}/methodology/og.jpg`,
      },
      {
        "@type": "ItemList",
        "@id": `${METHODOLOGY_URL}#framework-library`,
        name: "Executive Methodology Library",
        numberOfItems: METHODOLOGY_ENTRIES.length,
        itemListElement: METHODOLOGY_ENTRIES.map((entry, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: entry.name,
          url: `${SITE_URL}/articles/${entry.articleSlug}`,
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <MethodologyShell>
        <MethodologyContent query={query} domain={domain} />
      </MethodologyShell>
    </>
  );
}
