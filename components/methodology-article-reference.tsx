import Link from "next/link";
import { getMethodologyDomain, getOriginalEditorialMethodologyMapping } from "@/lib/methodology";

export function MethodologyArticleReference({ articleSlug }: { articleSlug: string }) {
  const entry = getOriginalEditorialMethodologyMapping(articleSlug);
  if (!entry) return null;
  const domain = getMethodologyDomain(entry.domainId);

  return (
    <aside className="mt-12 rounded-lg border border-zinc-200 p-5 dark:border-zinc-800" aria-labelledby="methodology-reference-heading">
      <h2 id="methodology-reference-heading" className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
        The Executive Operating Methodology
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{entry.reference}</p>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Operating domain: {domain.name}.</p>
      <p className="mt-3 text-sm">
        <Link
          href={`/methodology#${domain.anchor}`}
          className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-900 dark:text-zinc-100 dark:decoration-zinc-600 dark:hover:decoration-zinc-100"
        >
          Explore the complete methodology.
        </Link>
      </p>
    </aside>
  );
}
