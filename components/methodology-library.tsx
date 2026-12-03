import Link from "next/link";
import { ThemeCoverImage } from "@/components/theme-header-image";
import {
  METHODOLOGY_ENTRIES,
  OPERATING_DOMAINS,
  articleHref,
  filterMethodologyResources,
  getMethodologyDomain,
  resourceHref,
  type DomainId,
} from "@/lib/methodology";
import { getArticleThemeImages } from "@/lib/og-images";

const DOMAINS: Array<{ id: DomainId | "all"; label: string }> = [
  { id: "all", label: "All domains" },
  ...OPERATING_DOMAINS.map((domain) => ({ id: domain.id, label: domain.name })),
];

export function MethodologyLibrary({ query = "", domain = "all" }: { query?: string; domain?: string }) {
  const selected = domain === "all" || OPERATING_DOMAINS.some((item) => item.id === domain) ? domain : "";
  const results = filterMethodologyResources(query, selected || domain);

  return (
    <div>
      <form method="get" action="/methodology#framework-library" className="mb-6 space-y-4">
        <div>
          <label htmlFor="methodology-search" className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            Search methodologies
          </label>
          <input
            id="methodology-search"
            name="q"
            defaultValue={query}
            placeholder="Search by question, framework or editorial"
            className="mt-1 h-10 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
          />
        </div>
        <fieldset>
          <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Operating domain</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {DOMAINS.map((item) => (
              <label key={item.id} className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-zinc-300 px-3 py-2 text-xs text-zinc-700 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-green-500 dark:border-zinc-700 dark:text-zinc-300">
                <input type="radio" name="domain" value={item.id} defaultChecked={selected === item.id} />
                {item.label}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="rounded-md border border-zinc-300 px-3 py-2 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700">
            Apply filters
          </button>
          <a href="/methodology#framework-library" className="text-xs font-semibold underline decoration-zinc-300 underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500">Clear filters</a>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            {results.length} {results.length === 1 ? "methodology" : "methodologies"}
          </p>
        </div>
      </form>

      {results.length === 0 ? (
        <p className="rounded-lg border border-zinc-200 p-4 text-sm text-zinc-800 dark:border-zinc-800 dark:text-zinc-200">No methodologies match these filters.</p>
      ) : (
        <div className="grid gap-4">
          {results.map((entry) => {
            const entryDomain = getMethodologyDomain(entry.domainId);
            const links = [...entry.supportingResources, ...entry.interactiveResources].flatMap((item) => {
              const href = resourceHref(item);
              return href ? [{ name: item.name, href }] : [];
            });
            const images = getArticleThemeImages(entry.articleSlug);
            return (
              <article key={entry.id} className="overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800 sm:flex">
                {images ? (
                  <Link
                    href={articleHref(entry)}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="relative block h-36 w-full shrink-0 overflow-hidden bg-zinc-100 sm:h-auto sm:w-44 sm:self-stretch dark:bg-zinc-900"
                  >
                    <ThemeCoverImage
                      light={images.light}
                      dark={images.dark}
                      alt=""
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 176px"
                      loading="lazy"
                    />
                  </Link>
                ) : null}
                <div className="p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">{entryDomain.name}</p>
                <h3 className="mt-1 text-base font-semibold text-zinc-950 dark:text-zinc-50">{entry.name}</h3>
                <p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">{entry.question}</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{entry.definition}</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{entry.application}</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{entry.limitation}</p>
                <p className="mt-3 text-sm">
                  <Link href={articleHref(entry)} className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-900 dark:text-zinc-100 dark:decoration-zinc-600 dark:hover:decoration-zinc-100">
                    {entry.articleTitle}
                  </Link>
                </p>
                {links.length > 0 ? (
                  <ul className="mt-2 space-y-1 text-sm">
                    {links.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} className="text-zinc-700 underline decoration-zinc-300 underline-offset-2 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-50">
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
                </div>
              </article>
            );
          })}
        </div>
      )}
      <p className="sr-only">The unfiltered library contains {METHODOLOGY_ENTRIES.length} methodologies.</p>
    </div>
  );
}
