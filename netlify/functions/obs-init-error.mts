// obs-init-error.mts - Observability layer test: the module throws while it
// loads, so every invocation fails during init.
import type { Config } from "@netlify/functions";

console.log("obs-init-error: loading module");
throw new Error("obs-init-error: intentional init error");

export default (): Response => new Response("unreachable\n");

export const config: Config = { path: "/obs/init-error" };
