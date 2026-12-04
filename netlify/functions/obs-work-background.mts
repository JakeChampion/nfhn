// obs-work-background.mts - Observability layer test: a background function
// that waits `ms` milliseconds (default 3000, maximum 120000). With `throw=1`
// it throws after the wait.
export default async (request: Request): Promise<void> => {
  const url = new URL(request.url);
  const ms = Math.min(Number(url.searchParams.get("ms") ?? 3_000), 120_000);
  console.log(`obs-work-background: waiting ${ms} ms`);
  await new Promise((resolve) => setTimeout(resolve, ms));
  if (url.searchParams.get("throw") === "1") {
    throw new Error("obs-work-background: intentional error");
  }
  console.log("obs-work-background: done");
};
