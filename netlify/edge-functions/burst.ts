// burst.ts - Test endpoint for a burst of requests to a cold Nimble service.
//
// Each deploy gets a new Nimble service, so the first requests after a deploy
// go to a node that has no template for it. The test tool that uses this is
// nimble-cold-burst-repro: it sends hundreds of requests at once to one node.
//
// Query parameters:
//   mode=pass   (default) pass the request through to burst-origin, which waits
//               `ms`. Each request holds an inbound and an outbound connection.
//   mode=sleep  wait `ms` in the isolate, with no outbound connection.
//   mode=fast   respond at once.
//   ms          wait in milliseconds, default 10000, maximum 25000.
import type { Config, Context } from "@netlify/edge-functions";

const MAX_WAIT_MS = 25_000;

export default async (request: Request, context: Context): Promise<Response> => {
  const url = new URL(request.url);
  const mode = url.searchParams.get("mode") ?? "pass";
  const ms = Math.min(Number(url.searchParams.get("ms") ?? 10_000), MAX_WAIT_MS);
  const headers = {
    "cache-control": "no-store",
    "x-robots-tag": "noindex",
    "x-burst-deploy": context.deploy.id,
  };

  if (mode === "fast") {
    return new Response("fast\n", { headers });
  }
  if (mode === "sleep") {
    await new Promise((resolve) => setTimeout(resolve, ms));
    return new Response("sleep\n", { headers });
  }
  const response = await context.next();
  response.headers.set("x-burst-deploy", context.deploy.id);
  return response;
};

export const config: Config = {
  method: ["GET"],
  path: "/burst/*",
};
