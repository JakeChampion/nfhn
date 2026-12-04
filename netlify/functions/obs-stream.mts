// obs-stream.mts - Observability layer test: a streamed response that logs
// while it sends `chunks` chunks (default 5, maximum 50), 200 ms apart.
import type { Config } from "@netlify/functions";

const MAX_CHUNKS = 50;

export default (request: Request): Response => {
  const chunks = Math.min(Number(new URL(request.url).searchParams.get("chunks") ?? 5), MAX_CHUNKS);
  const encoder = new TextEncoder();
  const body = new ReadableStream({
    async start(controller) {
      for (let i = 0; i < chunks; i++) {
        console.log(`obs-stream: chunk ${i}`);
        controller.enqueue(encoder.encode(`chunk ${i}\n`));
        await new Promise((resolve) => setTimeout(resolve, 200));
      }
      controller.close();
    },
  });
  return new Response(body, { headers: { "content-type": "text/plain" } });
};

export const config: Config = { path: "/obs/stream" };
