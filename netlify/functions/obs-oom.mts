// obs-oom.mts - Observability layer test: allocates memory until the function
// runs out of memory.
import type { Config } from "@netlify/functions";

export default (): Response => {
  console.log("obs-oom: allocating");
  const chunks: Uint8Array[] = [];
  for (;;) chunks.push(new Uint8Array(64 * 1024 * 1024).fill(1));
};

export const config: Config = { path: "/obs/oom" };
