// obs-slow.mts - Observability layer test: waits `ms` milliseconds (default
// 5000, maximum 60000) before it responds. A large value makes the function
// time out.
import type { Config } from "@netlify/functions";

const MAX_WAIT_MS = 60_000;

export default async (request: Request): Promise<Response> => {
  const ms = Math.min(Number(new URL(request.url).searchParams.get("ms") ?? 5_000), MAX_WAIT_MS);
  console.log(`obs-slow: waiting ${ms} ms`);
  await new Promise((resolve) => setTimeout(resolve, ms));
  console.log("obs-slow: done");
  return Response.json({ function: "obs-slow", ms });
};

export const config: Config = { path: "/obs/slow" };
