// obs-scheduled.mts - Observability layer test: a scheduled function that runs
// every minute, so invocations arrive without a request through the CDN.
import type { Config } from "@netlify/functions";

export default (): void => {
  console.log("obs-scheduled: tick");
};

export const config: Config = { schedule: "* * * * *" };
