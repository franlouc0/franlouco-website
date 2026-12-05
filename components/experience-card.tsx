"use client";

import * as React from "react";
import Image from "next/image";
import { Briefcase } from "lucide-react";

interface ExperienceCardProps {
  role: string;
  company: string;
  years: string;
  logo?: string;
  emoji?: string;
  isActive?: boolean;
}

export const ExperienceCard = React.memo(function ExperienceCard({
  role,
  company,
  years,
  logo,
  emoji,
  isActive = false,
}: ExperienceCardProps) {
  return (
    <div className="flex min-h-11 items-center gap-3 rounded-lg border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900/90 md:min-h-0 md:items-start md:gap-2 md:rounded-none md:border-0 md:bg-transparent md:px-0 md:py-0 dark:md:bg-transparent">
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded bg-zinc-200/60 dark:bg-zinc-800/60 md:h-6 md:w-6">
        {logo ? (
          <Image
            src={logo}
            alt={`${company} logo - ${role} at ${company}`}
            width={40}
            height={40}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : emoji ? (
          <span className="text-xs" aria-label={`${company} icon`}>
            {emoji}
          </span>
        ) : (
          <Briefcase
            size={14}
            className="text-zinc-500 dark:text-zinc-400"
            aria-label={`${company} - ${role}`}
          />
        )}
      </div>
      
      <div className="flex min-w-0 flex-1 items-center gap-2">
        {/* Status indicator bullet - vertically centered */}
        <div className={`h-1.5 w-1.5 shrink-0 rounded-full ${
          isActive 
            ? 'bg-green-400 shadow-[0_0_4px_rgba(74,222,128,0.6)]' 
            : 'bg-red-400 shadow-[0_0_4px_rgba(248,113,113,0.6)]'
        }`} />
        
        <div className="flex-1 min-w-0">
        <h3 className="line-clamp-2 text-sm font-semibold leading-tight text-zinc-900 dark:text-zinc-50 md:truncate md:text-xs">
          {role}
        </h3>
        <div className="mt-0.5 flex items-center gap-1.5 text-xs leading-tight md:text-[11px]">
          <p className="text-zinc-600 truncate dark:text-zinc-400">
            {company}
          </p>
          <span className="text-zinc-400 dark:text-zinc-600">•</span>
          <p className="text-zinc-500 truncate dark:text-zinc-500">
            {years}
          </p>
        </div>
      </div>
      </div>
    </div>
  );
});
