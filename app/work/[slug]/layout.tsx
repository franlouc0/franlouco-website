import type { Metadata } from "next";
import { SITE_URL, AUTHOR_NAME } from "@/lib/constants";
import { PERSON_ID } from "@/lib/entity";
import { getWorkOgImage } from "@/lib/og-images";
import { getWorkById, getAllWorkIds } from "@/lib/work";

interface WorkLayoutProps {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
}

export function generateStaticParams() {
  return getAllWorkIds().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: WorkLayoutProps): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkById(slug);
  if (!work) {
    return { title: "Work Not Found" };
  }

  const title = work.seoTitle ?? work.title;
  const rawDescription =
    work.metaDescription ||
    work.subtitle ||
    `${work.company} — ${work.role} (${work.period}). ${work.impact}`;
  const description =
    rawDescription.length > 160
      ? rawDescription.slice(0, 157).trim() + "..."
      : rawDescription;
  const ogImage = getWorkOgImage(work.id);

  return {
    title,
    description,
    authors: [{ name: AUTHOR_NAME }],
    openGraph: {
      title: work.ogTitle ?? `${title} | Francisco Lourenço`,
      description: work.ogDescription ?? description,
      type: "article",
      url: `${SITE_URL}/work/${work.id}`,
      siteName: "Francisco Lourenço",
      publishedTime: work.datePublished,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: work.ogTitle ? 630 : 800,
          alt: `${work.company} — ${work.title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: work.ogTitle ?? `${title} | Francisco Lourenço`,
      description: work.ogDescription ?? description,
      images: [ogImage],
    },
    alternates: {
      canonical: `${SITE_URL}/work/${work.id}`,
    },
    ...(work.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

const caseStudySchema: Record<string, { date: string; about: string[]; keywords: string }> = {
  "driving-growth-web3-blockchain": {
    date: "2026-11-29",
    about: ["IBC Group", "Web3 growth", "Go-to-market strategy", "From Slides to Systems"],
    keywords: "IBC Group, Web3 growth, go-to-market, From Slides to Systems, LitVM, SIXR Cricket, REalloys, SendFeedback.ai",
  },
  "i-built-an-advertising-platform-that-promises-nothing": {
    date: "2026-11-30",
    about: ["Useless Ads", "AI-assisted software development", "Building in public", "Micro-subscriptions"],
    keywords: "Useless Ads, building in public, AI-assisted development, micro-SaaS, organic growth, Cursor, Stripe, Supabase",
  },
};

export default async function WorkLayout({ children, params }: WorkLayoutProps) {
  const { slug } = await params;
  const work = getWorkById(slug);
  const schema = caseStudySchema[slug];
  if (!schema || !work) {
    return <>{children}</>;
  }

  const pageUrl = `${SITE_URL}/work/${work.id}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${pageUrl}#article`,
    name: work.title,
    headline: work.title,
    description: work.metaDescription,
    url: pageUrl,
    image: getWorkOgImage(work.id),
    inLanguage: "en-GB",
    datePublished: schema.date,
    dateModified: schema.date,
    author: { "@id": PERSON_ID },
    about: schema.about.map((name) => ({ "@type": "Thing", name })),
    keywords: schema.keywords,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
