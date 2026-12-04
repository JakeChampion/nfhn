// obs-global-log.mts - Observability layer test: logs outside the handler, at
// module load and from a timer that fires after the response.
import type { Config } from "@netlify/functions";

console.log("obs-global-log: module loaded");

export default (): Response => {
  setTimeout(() => console.log("obs-global-log: timer after response"), 50);
  return Response.json({ function: "obs-global-log" });
};

export const config: Config = { path: "/obs/global-log" };
