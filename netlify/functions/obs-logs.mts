// obs-logs.mts - Observability layer test: writes `n` log lines (default 100,
// maximum 5000), so that one invocation fills a large telemetry batch.
import type { Config } from "@netlify/functions";

const MAX_LINES = 5_000;

export default (request: Request): Response => {
  const n = Math.min(Number(new URL(request.url).searchParams.get("n") ?? 100), MAX_LINES);
  for (let i = 0; i < n; i++) console.log(`obs-logs: line ${i} of ${n}`);
  return Response.json({ function: "obs-logs", lines: n });
};

export const config: Config = { path: "/obs/logs" };
