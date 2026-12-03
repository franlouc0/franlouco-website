"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Shuffle } from "lucide-react";

const LINES = [
  "This page was in the deck. It never made the build.",
  "Distribution worked. The destination did not.",
  "You have found a feature nobody shipped.",
  "Someone linked it. Nobody built it.",
  "A commitment, with no page behind it.",
  "This URL is confident. The sitemap is not.",
];

const COLOURS: Array<[number, number, number]> = [
  [32, 96, 48],
  [48, 132, 58],
  [72, 168, 74],
  [110, 204, 92],
  [24, 84, 70],
  [40, 128, 108],
  [18, 64, 44],
  [86, 176, 96],
];

type Speck = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  speed: number;
  alpha: number;
  colour: [number, number, number];
};

function makeSpeck(width: number, height: number): Speck {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.62) * 11,
    vy: (Math.random() - 0.48) * 8,
    size: Math.random() < 0.72 ? 1.2 : Math.random() < 0.7 ? 1.8 : 2.4,
    phase: Math.random() * Math.PI * 2,
    speed: 0.35 + Math.random() * 0.9,
    alpha: 0.55 + Math.random() * 0.45,
    colour: COLOURS[Math.floor(Math.random() * COLOURS.length)],
  };
}

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvasNode = canvasRef.current;
    if (!canvasNode) return;
    const contextNode = canvasNode.getContext("2d");
    if (!contextNode) return;
    const canvas: HTMLCanvasElement = canvasNode;
    const context: CanvasRenderingContext2D = contextNode;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let specks: Speck[] = [];
    let frame = 0;
    let last = performance.now();

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const nextCount = Math.max(160, Math.min(820, Math.round((width * height) / 1700)));
      if (specks.length < nextCount) {
        specks = specks.concat(
          Array.from({ length: nextCount - specks.length }, () => makeSpeck(width, height)),
        );
      } else {
        specks = specks.slice(0, nextCount);
      }
    }

    function draw(time: number) {
      context.clearRect(0, 0, width, height);
      for (const speck of specks) {
        const twinkle = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(time * 0.001 * speck.speed + speck.phase));
        const [red, green, blue] = speck.colour;
        context.fillStyle = `rgba(${red},${green},${blue},${speck.alpha * twinkle})`;
        context.fillRect(speck.x, speck.y, speck.size, speck.size);
      }
    }

    function tick(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      for (const speck of specks) {
        const sway = Math.sin(now * 0.00032 + speck.phase);
        const lift = Math.cos(now * 0.00024 + speck.phase * 1.4);
        speck.x += (speck.vx + sway * 4.5) * dt;
        speck.y += (speck.vy + lift * 3.5) * dt;
        if (speck.x < -3) speck.x = width + 3;
        if (speck.x > width + 3) speck.x = -3;
        if (speck.y < -3) speck.y = height + 3;
        if (speck.y > height + 3) speck.y = -3;
      }
      draw(now);
      frame = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);
    if (reduce) {
      draw(0);
    } else {
      frame = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 h-full w-full" />;
}

export function NotFoundExperience({ latestHref }: { latestHref?: string }) {
  const [index, setIndex] = useState(0);

  function anotherExcuse() {
    setIndex((current) => {
      let next = current;
      while (next === current) {
        next = Math.floor(Math.random() * LINES.length);
      }
      return next;
    });
  }

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-x-hidden bg-black px-6 py-16 text-zinc-50">
      <ParticleField />
      <div className="relative z-10 w-[540px] max-w-full">
        <Image
          src="/404-drift.gif?v=3"
          alt=""
          width={540}
          height={408}
          unoptimized
          className="h-auto w-full"
        />
        <div className="relative z-10 -mt-[28%] flex flex-col items-center px-4 text-center">
        <h1 className="max-w-md text-xl font-medium tracking-tight text-zinc-100 sm:text-2xl" aria-live="polite">
          {LINES[index]}
        </h1>
        <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-green-400 bg-green-400 px-5 text-sm font-semibold text-zinc-900 transition-colors hover:border-green-500 hover:bg-green-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Go home
          </Link>
          <button
            type="button"
            onClick={anotherExcuse}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-zinc-700 bg-black px-5 text-sm font-semibold text-zinc-100 transition-colors hover:border-zinc-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
          >
            <Shuffle className="h-4 w-4" aria-hidden />
            Another excuse
          </button>
        </div>
        <p className="mt-5 text-sm text-zinc-500">
          <Link href="/about" className="text-zinc-300 underline-offset-4 hover:underline">
            About
          </Link>
          {latestHref ? (
            <>
              {" · "}
              <Link href={latestHref} className="text-zinc-300 underline-offset-4 hover:underline">
                Latest article
              </Link>
            </>
          ) : null}
        </p>
        </div>
      </div>
    </main>
  );
}
