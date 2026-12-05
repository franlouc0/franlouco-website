"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

const barClass =
  "fixed right-3 top-[env(safe-area-inset-top)] z-50 flex h-14 items-center gap-1.5 md:absolute md:right-auto md:top-16 md:left-6 md:z-30 md:h-auto md:max-w-[calc(100%-3rem)] md:flex-wrap md:gap-2 lg:top-8 lg:left-8";

export function StoryToolbar({ children }: { children: ReactNode }) {
  const [phone, setPhone] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const query = window.matchMedia("(max-width: 767px)");
    const apply = () => setPhone(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  const bar = <div className={barClass}>{children}</div>;
  if (phone && mounted) return createPortal(bar, document.body);
  return bar;
}

const phoneBarClass =
  "fixed right-3 top-[env(safe-area-inset-top)] z-50 flex h-14 items-center gap-1.5";

export function PhoneToolbar({ children }: { children: ReactNode }) {
  const [phone, setPhone] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const query = window.matchMedia("(max-width: 767px)");
    const apply = () => setPhone(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  if (!phone || !mounted) return null;
  return createPortal(<div className={phoneBarClass}>{children}</div>, document.body);
}
