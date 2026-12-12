/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets a second build run next to `npm run dev` without sharing .next
  // (e.g. NEXT_DIST_DIR=.next-verify npm run build).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    // Files uploaded from /admin are stored in Vercel Blob.
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
    ],
  },
};

export default nextConfig;
