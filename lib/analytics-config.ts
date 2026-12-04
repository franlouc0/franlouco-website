export const GA_MEASUREMENT_ID = "G-VSBRK1TQDG";

/**
 * Production collection is on only for a Vercel production deployment.
 * Local `next dev` and a local `next start` leave VERCEL_ENV unset, even when NODE_ENV is production.
 * The hostname is not consulted, so a local host cannot switch collection on or off by itself.
 */
export function isProductionAnalyticsEnabled(
  env: { VERCEL_ENV?: string } = { VERCEL_ENV: process.env.VERCEL_ENV },
): boolean {
  return env.VERCEL_ENV === "production";
}
