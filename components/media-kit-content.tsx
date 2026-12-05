import { Briefcase, FileText, FolderOpen, Mic, Quote, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ThemeCoverImage } from "@/components/theme-header-image";
import { calculateReadingTime } from "@/lib/article-utils";
import { getArticleById } from "@/lib/articles";
import { getArticleGridPath, getArticleThemeImages } from "@/lib/og-images";
import {
  biographies,
  caseStudies,
  experience,
  formatFileSize,
  mediaResources,
  pillars,
  primaryArticleIds,
  profiles,
  questions,
  references,
  topics,
} from "@/lib/media-kit";
import { CopyTextButton, MediaEnquiryButton, PdfResourceActions, TrackedExternalLink, TrackedProfileLink } from "@/components/media-kit-controls";
import { AskAi } from "@/components/ask-ai";

const linkClass = "font-medium text-green-700 underline decoration-green-400 underline-offset-2 dark:text-green-400";

const experienceLogos: Record<string, string> = {
  AMPLEAR: "/amplear.jpg",
  "IBC Group": "/ibcgroup.png",
  Coompass: "/coompass.jpg",
  Polkamarkets: "/polkamarkets.jpg",
  "Würth Portugal": "/wuerth.jpg",
};

const referenceLogos: Record<string, string[]> = {
  "grace-2025": ["/references/ipam.png", "/partnerships/grace.png"],
  "astronaut-2021": ["/references/picolo.png"],
};

function articleCard(id: string) {
  const article = getArticleById(id);
  if (!article) return null;
  const themeImages = getArticleThemeImages(id);
  return {
    id,
    title: article.title,
    description: article.description ?? article.subtitle ?? "",
    date: article.date,
    minutes: calculateReadingTime(article.content),
    image: themeImages?.light ?? getArticleGridPath(id),
    imageDark: themeImages?.dark,
  };
}

export function MediaKitContent() {
  const primary = primaryArticleIds.map(articleCard).filter((item): item is NonNullable<typeof item> => item !== null);
  const questionText = questions.map((question, index) => `${index + 1}. ${question}`).join("\n");

  return (
    <div>
      <header className="mt-2 md:mt-8">
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400 md:text-left">Press and professional resources</p>
        <div className="mt-4 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_180px]">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">Media Kit</h1>
            <p className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">Francisco Lourenço</p>
            <p className="mt-1 text-sm font-semibold text-zinc-800 dark:text-zinc-200">Marketing, Growth &amp; Operations Executive</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Connecting strategy with business execution.</p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              This is the official media kit of Francisco Lourenço, a Marketing, Growth &amp; Operations Executive based in Portugal.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              It provides professional biographies, selected career credentials, speaking and interview topics, published articles, case studies and public references for journalists, event organisers, podcast hosts and professional collaborators.
            </p>
            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">Based in Portugal. English and Portuguese.</p>
          </div>
          <div className="relative aspect-[3/4] w-full max-w-[180px] overflow-hidden rounded-md">
            <Image src="/francisco-lourenco.jpg" alt="Francisco Lourenço" fill sizes="180px" className="object-cover" priority />
          </div>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-2">
          <a href="#resources" className="flex h-full min-h-11 flex-col items-center justify-center gap-1 rounded-md bg-green-400 px-2 py-2 text-center text-xs font-semibold leading-tight text-zinc-900">
            <FileText className="h-4 w-4" aria-hidden="true" />
            Media resources
          </a>
          <a href="#biographies" className="flex h-full min-h-11 flex-col items-center justify-center gap-1 rounded-md border border-zinc-300 px-2 py-2 text-center text-xs font-semibold leading-tight dark:border-zinc-700">
            <User className="h-4 w-4" aria-hidden="true" />
            Biographies
          </a>
          <a href="#expertise" className="flex h-full min-h-11 flex-col items-center justify-center gap-1 rounded-md border border-zinc-300 px-2 py-2 text-center text-xs font-semibold leading-tight dark:border-zinc-700">
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            Expertise
          </a>
          <a href="#speaking" className="flex h-full min-h-11 flex-col items-center justify-center gap-1 rounded-md border border-zinc-300 px-2 py-2 text-center text-xs font-semibold leading-tight dark:border-zinc-700">
            <Mic className="h-4 w-4" aria-hidden="true" />
            Speaking topics
          </a>
          <a href="#work" className="flex h-full min-h-11 flex-col items-center justify-center gap-1 rounded-md border border-zinc-300 px-2 py-2 text-center text-xs font-semibold leading-tight dark:border-zinc-700">
            <FolderOpen className="h-4 w-4" aria-hidden="true" />
            Selected work
          </a>
          <a href="#references" className="flex h-full min-h-11 flex-col items-center justify-center gap-1 rounded-md border border-zinc-300 px-2 py-2 text-center text-xs font-semibold leading-tight dark:border-zinc-700">
            <Quote className="h-4 w-4" aria-hidden="true" />
            References
          </a>
        </div>
      </header>

      <section id="resources" className="mt-14 scroll-mt-8" aria-labelledby="resources-heading">
        <h2 id="resources-heading" className="text-xl font-semibold">Media Resources</h2>
        <div className="mt-4 space-y-3">
          {mediaResources.map((resource) => (
            <article key={resource.id} className="rounded-md border border-zinc-200 p-4 dark:border-zinc-800">
              <div className="flex items-start gap-3">
                <FileText className="mt-0.5 h-5 w-5 shrink-0 text-zinc-700 dark:text-zinc-300" aria-hidden="true" />
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">{resource.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{resource.description}</p>
                  <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
                    PDF · A4 landscape · {resource.pageCount} page · {formatFileSize(resource.fileSizeBytes)}
                  </p>
                  <PdfResourceActions
                    href={resource.href}
                    filename={resource.filename}
                    resourceId={resource.id}
                    orientation={resource.orientation}
                    contentVersion={resource.contentVersion}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <AskAi placement="media" />

      <section id="biographies" className="mt-14 scroll-mt-8" aria-labelledby="biographies-heading">
        <h2 id="biographies-heading" className="text-xl font-semibold">Official biographies</h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Medium is the recommended general-purpose version. The selector works without JavaScript.</p>
        <fieldset className="media-bios mt-4">
          <legend className="sr-only">Choose a biography</legend>
          {biographies.map((bio) => (
            <input key={bio.id} className="sr-only" type="radio" name="biography" id={`bio-${bio.id}`} defaultChecked={bio.id === "medium"} />
          ))}
          <div className="bio-labels flex flex-wrap gap-2">
            {biographies.map((bio) => (
              <label key={bio.label} htmlFor={`bio-${bio.id}`} className="inline-flex cursor-pointer rounded-md border border-zinc-300 px-3 py-1.5 text-sm focus-within:ring-2 focus-within:ring-green-400 dark:border-zinc-700">
                {bio.label}
              </label>
            ))}
          </div>
          {biographies.map((bio) => (
            <article key={bio.id} id={`panel-${bio.id}`} className={`panel panel-${bio.id} mt-4`}>
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{bio.label}</p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{bio.use} {bio.words} words.</p>
              {bio.text.split("\n\n").map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="mt-3 text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">{paragraph}</p>
              ))}
              <CopyTextButton text={bio.text} idleLabel="Copy biography" bioType={bio.id} />
            </article>
          ))}
        </fieldset>
        <style>{`
          .media-bios .panel { display: none; }
          ${biographies.map((bio) => `.media-bios #bio-${bio.id}:checked ~ .panel-${bio.id} { display: block; }`).join("\n")}
          ${biographies.map((bio) => `.media-bios #bio-${bio.id}:checked ~ .bio-labels label[for="bio-${bio.id}"] { background: #4ade80; color: #09090b; border-color: #4ade80; }`).join("\n")}
          ${biographies.map((bio) => `.media-bios #bio-${bio.id}:focus-visible ~ .bio-labels label[for="bio-${bio.id}"] { outline: 2px solid #4ade80; outline-offset: 2px; }`).join("\n")}
        `}</style>
      </section>

      <section id="expertise" className="mt-14 scroll-mt-8" aria-labelledby="expertise-heading">
        <h2 id="expertise-heading" className="text-xl font-semibold">Areas of expertise</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="rounded-md border border-zinc-200 p-4 dark:border-zinc-800">
              <h3 className="text-sm font-semibold">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{pillar.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="mt-14 scroll-mt-8" aria-labelledby="experience-heading">
        <div className="flex items-center gap-2">
          <h2 id="experience-heading" className="text-xl font-semibold">Selected professional experience</h2>
          <span className="inline-flex h-6 items-center rounded-md border border-zinc-300 bg-zinc-100 px-2 text-xs font-semibold text-zinc-600 dark:border-zinc-700/50 dark:bg-zinc-800/50 dark:text-zinc-400">
            {experience.length}
          </span>
        </div>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">A short selection, not a full career history. The <Link className={linkClass} href="/about">professional profile</Link> carries the longer list.</p>
        <ul className="mt-4 space-y-2">
          {experience.map((item) => (
            <li key={item.organisation} className="flex min-h-11 items-start gap-3 rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/90">
              <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md bg-white ring-1 ring-zinc-200 dark:ring-zinc-700">
                <Image src={experienceLogos[item.organisation]} alt="" fill sizes="40px" className="object-cover" />
              </span>
              <span className="min-w-0">
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">{item.organisation}</h3>
                <p className="mt-0.5 text-sm text-zinc-800 dark:text-zinc-200">{item.role}</p>
                <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{item.detail}</p>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section id="speaking" className="mt-14 scroll-mt-8" aria-labelledby="speaking-heading">
        <h2 id="speaking-heading" className="text-xl font-semibold">Speaking and interview topics</h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">These are proposed topics, not a record of previous appearances. Possible formats include interviews, podcasts, panels, workshops, academic guest sessions and executive discussions. Availability is not confirmed.</p>
        <div className="mt-4 space-y-3">
          {topics.map((topic, index) => (
            <details key={topic.title} className="rounded-md border border-zinc-200 px-4 py-3 dark:border-zinc-800" open={index === 0}>
              <summary className="cursor-pointer text-sm font-semibold">{topic.title}</summary>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{topic.description}</p>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Audience: {topic.audience}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="questions" className="mt-14 scroll-mt-8" aria-labelledby="questions-heading">
        <h2 id="questions-heading" className="text-xl font-semibold">Suggested interview questions</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          {questions.map((question) => <li key={question}>{question}</li>)}
        </ol>
        <CopyTextButton text={questionText} idleLabel="Copy interview questions" />
      </section>

      <section id="writing" className="mt-14 scroll-mt-8" aria-labelledby="writing-heading">
        <h2 id="writing-heading" className="text-xl font-semibold">Selected writing</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {primary.map((article) => (
            <Link key={article.id} href={`/articles/${article.id}`} className="overflow-hidden rounded-md border border-zinc-200 dark:border-zinc-800">
              {article.image ? (
                <span className="relative block aspect-video">
                  <ThemeCoverImage
                    light={article.image}
                    dark={article.imageDark}
                    alt=""
                    sizes="(max-width: 640px) 100vw, 360px"
                    className="object-cover"
                  />
                </span>
              ) : null}
              <span className="block p-4">
                <span className="block text-sm font-semibold text-zinc-950 dark:text-zinc-50">{article.title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{article.description}</span>
                <span className="mt-2 block text-xs text-zinc-600 dark:text-zinc-400">{article.date} · {article.minutes} min read</span>
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-sm"><Link className={linkClass} href="/?order=article">Featured articles on the homepage</Link></p>
      </section>

      <section id="work" className="mt-14 scroll-mt-8" aria-labelledby="work-heading">
        <h2 id="work-heading" className="text-xl font-semibold">Selected case studies</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {caseStudies.map((study) => (
            <Link key={study.id} href={`/work/${study.id}`} className="overflow-hidden rounded-md border border-zinc-200 dark:border-zinc-800">
              <span className="relative block aspect-video">
                <Image src={study.image} alt="" fill sizes="(max-width: 640px) 100vw, 360px" className="object-cover" />
              </span>
              <span className="block p-4">
                <span className="block text-sm font-semibold text-zinc-950 dark:text-zinc-50">{study.title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{study.description}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section id="references" className="mt-14 scroll-mt-8" aria-labelledby="references-heading">
        <div className="flex items-center gap-2">
          <h2 id="references-heading" className="text-xl font-semibold">Selected Public References</h2>
          <span className="inline-flex h-6 items-center rounded-md border border-zinc-300 bg-zinc-100 px-2 text-xs font-semibold text-zinc-600 dark:border-zinc-700/50 dark:bg-zinc-800/50 dark:text-zinc-400">
            {references.length}
          </span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">The following publications and institutional references document selected aspects of Francisco Lourenço&apos;s professional background, including historical executive roles, entrepreneurial activities, interviews and academic-industry participation.</p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">References are provided for professional context and attribution. Inclusion does not imply endorsement, sponsorship or an ongoing affiliation with the publishing organisation.</p>
        <div className="mt-4 space-y-2">
          {references.map((item) => (
            <article key={item.id} className="flex min-h-11 items-start gap-3 rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/90">
              <span className="flex shrink-0 flex-col gap-1">
                {(referenceLogos[item.id] ?? [undefined]).map((src, index) => (
                  <span key={src ?? index} className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-md bg-white ring-1 ring-zinc-200 dark:ring-zinc-700">
                    {src ? (
                      <Image src={src} alt="" fill sizes="40px" className="object-contain p-0.5" />
                    ) : (
                      <span className="text-[10px] font-semibold text-zinc-700">{item.links[0].publisher.slice(0, 2).toUpperCase()}</span>
                    )}
                  </span>
                ))}
              </span>
              <span className="min-w-0">
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">{item.links.map((link) => link.publisher).join(" and ")} · {item.year}</h3>
                <span className="mt-1 block text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{item.context}</span>
                <ul className="mt-2 space-y-1 text-sm">
                  {item.links.map((link) => (
                    <li key={link.href}>
                      <TrackedExternalLink href={link.href} publisherSlug={link.slug} referenceType={link.type}>{link.title}</TrackedExternalLink>
                      <span className="text-zinc-600 dark:text-zinc-400"> · {link.type}</span>
                    </li>
                  ))}
                </ul>
              </span>
            </article>
          ))}
        </div>
      </section>

      <section id="enquiries" className="mt-14 scroll-mt-8" aria-labelledby="enquiries-heading">
        <h2 id="enquiries-heading" className="text-xl font-semibold">Professional enquiries</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">For interviews, podcasts, events, executive conversations and professional collaborations, please get in touch through the contact details below.</p>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
          <MediaEnquiryButton />
          {profiles.map((profile) => (
            <TrackedProfileLink key={profile.href} href={profile.href} label={profile.label} contactType={profile.type} />
          ))}
        </div>
      </section>
    </div>
  );
}
