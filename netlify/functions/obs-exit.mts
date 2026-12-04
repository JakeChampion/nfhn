// obs-exit.mts - Observability layer test: the process exits during the
// invocation, so the runtime restarts.
import type { Config } from "@netlify/functions";

export default (): Response => {
  console.log("obs-exit: exiting the process");
  process.exit(1);
};

export const config: Config = { path: "/obs/exit" };
