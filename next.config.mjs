import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// Gives `next dev` access to the Cloudflare bindings defined in wrangler.jsonc.
// It is a no-op outside of `next dev`.
initOpenNextCloudflareForDev();

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Shared hosting often caps the number of processes a build may spawn.
  // One worker keeps `next build` from failing with EAGAIN / worker errors.

  images: {
    // Cloudflare Workers only optimizes images when Cloudflare Images is
    // enabled (paid) or a /cdn-cgi/image loader is configured. Serving the
    // originals through next/image keeps every page working on the free plan
    // and keeps image bytes off the Worker's CPU budget.
    unoptimized: true,
    remotePatterns: [
      // Images returned by the live API (Laravel + Cloudinary).
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "api.auralounge.com.ng" },
      // Placeholder hosts used by the local mock API routes.
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "placehold.co" },
    ],
  },
};

export default nextConfig;
