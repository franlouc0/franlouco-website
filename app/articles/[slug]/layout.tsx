import type { Metadata } from "next";
import { SITE_URL, AUTHOR_NAME } from "@/lib/constants";
import { getArticleById, getAllArticleIds } from "@/lib/articles";
import { generateArticleDescription } from "@/lib/article-utils";
import { getArticleOgImage } from "@/lib/og-images";

interface ArticleLayoutProps {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
}

export function generateStaticParams() {
  return getAllArticleIds().sort().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArticleLayoutProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleById(slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  const description = article.description ?? generateArticleDescription(article.content, article.title);
  const ogImage = getArticleOgImage(article.id);
  const title = article.seoTitle ?? article.title;
  const ogHeight = ogImage.includes("/og/articles/") ? 630 : 800;

  return {
    title,
    description,
    keywords: article.tags,
    authors: [{ name: AUTHOR_NAME }],
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: article.date,
      authors: [AUTHOR_NAME],
      tags: article.tags,
      url: `${SITE_URL}/articles/${article.id}`,
      images: [
        { url: ogImage, width: 1200, height: ogHeight, alt: article.title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    alternates: {
      canonical: `${SITE_URL}/articles/${article.id}`,
    },
  };
}

export default async function ArticleLayout({ children, params }: ArticleLayoutProps) {
  const { slug } = await params;
  const article = getArticleById(slug);
  if (!article) return <>{children}</>;

  const pageUrl = `${SITE_URL}/articles/${article.id}`;
  const description = article.description ?? generateArticleDescription(article.content, article.title);
  const wordCount = article.content
    .split("\n")
    .filter((line) => !line.trim().startsWith(":::"))
    .join(" ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${pageUrl}#article`,
    headline: article.title,
    description,
    image: getArticleOgImage(article.id),
    datePublished: article.date,
    dateModified: article.updated ?? article.date,
    inLanguage: article.language ?? "en-US",
    articleSection: article.category ?? article.tags[0],
    keywords: article.tags.join(", "),
    wordCount,
    author: {
      "@type": "Person",
      name: AUTHOR_NAME,
      url: SITE_URL,
      sameAs: [
        "https://www.linkedin.com/in/franlouco/",
        "https://github.com/franlouc0",
      ],
    },
    publisher: {
      "@type": "Person",
      name: AUTHOR_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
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
