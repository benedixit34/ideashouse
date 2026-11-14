/** @type {import('next').NextConfig} */
const nextConfig = {
  // Shared hosting often caps the number of processes a build may spawn.
  // One worker keeps `next build` from failing with EAGAIN / worker errors.
  experimental: {
    cpus: 1,
  },
  images: {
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
