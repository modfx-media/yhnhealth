import { connection } from "next/server";

export function isProductionBuild(): boolean {
  return process.env.NEXT_PHASE === "phase-production-build";
}

/**
 * Run a public read. On failure, serve `fallback` for this request only.
 * Runtime fallbacks call connection() so the HTML is not stored in the ISR
 * cache; a failed regeneration therefore leaves the last good page in place.
 * During `next build`, return the fallback directly so an unreachable
 * database still prerenders. Those build-time pages keep the route's
 * `revalidate` (3600) and are also refreshed by the CMS revalidation hooks.
 */
export async function withCMS<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    console.error("[cms]", error);
    if (!isProductionBuild()) {
      await connection();
    }
    return fallback;
  }
}
