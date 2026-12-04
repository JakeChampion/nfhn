// obs-ok.mts - Observability layer test: a normal invocation with one log line.
import type { Config, Context } from "@netlify/functions";

export default (_request: Request, context: Context): Response => {
  console.log("obs-ok: handled request");
  return Response.json({ function: "obs-ok", requestId: context.requestId });
};

export const config: Config = { path: "/obs/ok" };
