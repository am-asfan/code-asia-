import type { NextConfig } from "next";

/** Origin of the PHP host that serves the original /forms/*.php handlers. Read at build time. */
const formsOrigin = process.env.FORMS_BACKEND_URL?.replace(/\/+$/, "");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  async redirects() {
    return [{ source: "/index.html", destination: "/", statusCode: 301 }];
  },
  async rewrites() {
    return formsOrigin ? [{ source: "/forms/:path*", destination: `${formsOrigin}/forms/:path*` }] : [];
  },
};

export default nextConfig;
