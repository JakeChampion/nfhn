// burst-origin.mts - Slow origin for the pass mode of the burst edge function.
// It waits `ms` milliseconds (default 10000, maximum 25000), then responds.
import type { Config } from "@netlify/functions";

const MAX_WAIT_MS = 25_000;

export default async (request: Request): Promise<Response> => {
  const url = new URL(request.url);
  const ms = Math.min(Number(url.searchParams.get("ms") ?? 10_000), MAX_WAIT_MS);
  await new Promise((resolve) => setTimeout(resolve, ms));
  return new Response("origin\n", {
    headers: { "cache-control": "no-store", "x-robots-tag": "noindex" },
  });
};

export const config: Config = {
  method: ["GET"],
  path: "/burst/*",
};
