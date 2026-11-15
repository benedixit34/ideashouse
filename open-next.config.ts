import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// No R2 bucket is configured, so ISR/incremental cache stays in "dummy" mode.
// API responses are still cached in-process by `api/client.tsx`, and every
// page that reads `searchParams` is rendered per request anyway.
export default defineCloudflareConfig({});
