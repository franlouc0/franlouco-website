import { SITE_URL } from "@/lib/constants";

/** Stable identifier for the canonical Person entity. Reuse this @id everywhere. */
export const PERSON_ID = `${SITE_URL}/#person`;

export const PROFESSIONAL_TITLE = "Marketing, Growth & Operations Executive";

/** Enduring description. Current employers stay in the experience list, not in this sentence. */
export const SITE_DESCRIPTION =
  "Portugal-based marketing, growth and operations executive. Go-to-market, business operations and technology ventures, from Web2 to Web3.";

/** Public profiles confirmed on the site. Do not add guessed accounts. */
export const PERSON_SAME_AS = [
  "https://www.linkedin.com/in/franlouco/",
  "https://github.com/franlouc0",
  "https://x.com/franagl",
];

export const personJsonLd = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Francisco Lourenço",
  url: SITE_URL,
  jobTitle: PROFESSIONAL_TITLE,
  description: SITE_DESCRIPTION,
  image: `${SITE_URL}/opengraph-image2.png`,
  email: "hello@franlou.co",
  address: {
    "@type": "PostalAddress",
    addressCountry: "PT",
  },
  sameAs: PERSON_SAME_AS,
  knowsAbout: [
    "Marketing strategy",
    "Growth strategy",
    "Go-to-market strategy",
    "Business operations",
    "Entrepreneurship",
    "Product development",
    "Web3",
    "Blockchain technology",
  ],
};

export const websiteJsonLd = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Francisco Lourenço",
  description: SITE_DESCRIPTION,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};
