import type { Metadata } from "next";
import { NotFoundExperience } from "@/components/not-found-experience";
import { getLatestArticle } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  const latest = getLatestArticle();
  return <NotFoundExperience latestHref={latest ? `/articles/${latest.id}` : undefined} />;
}
