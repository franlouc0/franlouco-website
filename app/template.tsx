"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

function isSection(path: string | null, section: "/articles" | "/work") {
  return Boolean(path?.startsWith(section));
}

function sameSection(from: string | null, to: string | null) {
  return (
    (isSection(from, "/articles") && isSection(to, "/articles")) ||
    (isSection(from, "/work") && isSection(to, "/work"))
  );
}

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isAnimating, setIsAnimating] = useState(true);
  const [isSlidingOut, setIsSlidingOut] = useState(false);
  const [displayChildren, setDisplayChildren] = useState(children);
  const [isMobile, setIsMobile] = useState(false);
  const [previousPathname, setPreviousPathname] = useState(pathname);
  const [pendingPath, setPendingPath] = useState<string | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1023px)");
    const apply = () => setIsMobile(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  if (pathname !== previousPathname) {
    if (sameSection(previousPathname, pathname)) {
      setPreviousPathname(pathname);
      setPendingPath(null);
      setDisplayChildren(children);
      setIsAnimating(true);
      setIsSlidingOut(false);
    } else if (pendingPath !== pathname) {
      setPendingPath(pathname);
      setIsAnimating(false);
      setIsSlidingOut(pathname === "/" && (isSection(previousPathname, "/articles") || isSection(previousPathname, "/work")));
    }
  } else if (pendingPath === null && children !== displayChildren) {
    setDisplayChildren(children);
  }

  useEffect(() => {
    if (!pendingPath || pendingPath !== pathname) return;

    const forward = previousPathname === "/" && (isSection(pathname, "/articles") || isSection(pathname, "/work"));
    const duration = forward && window.innerWidth < 1024 ? 900 : 700;
    const timer = window.setTimeout(() => {
      setDisplayChildren(children);
      setIsSlidingOut(false);
      setPreviousPathname(pathname);
      setPendingPath(null);
      window.setTimeout(() => setIsAnimating(true), 50);
    }, duration);

    return () => window.clearTimeout(timer);
  }, [pendingPath, pathname, children, previousPathname]);

  const settled = isAnimating && !isSlidingOut;
  const transform = settled
    ? "opacity-100 translate-x-0 translate-y-0"
    : isSlidingOut
      ? isMobile
        ? "opacity-0 translate-y-full"
        : "opacity-0 translate-x-full"
      : isMobile
        ? "opacity-0 translate-y-full"
        : "opacity-0 translate-x-0";

  return (
    <div
      className={`transition-all ease-page ${transform}`}
      style={{ transitionDuration: `${isMobile ? 900 : 700}ms` }}
    >
      {displayChildren}
    </div>
  );
}
