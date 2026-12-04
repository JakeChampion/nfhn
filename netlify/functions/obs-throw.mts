// obs-throw.mts - Observability layer test: the handler throws.
import type { Config } from "@netlify/functions";

export default (): Response => {
  console.log("obs-throw: about to throw");
  throw new Error("obs-throw: intentional error");
};

export const config: Config = { path: "/obs/throw" };
