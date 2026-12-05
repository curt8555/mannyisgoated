import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/media/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
  async redirects() {
    // Paths from the previous site, so existing links and search results keep working.
    return [
      { source: "/hotels.html", destination: "/services/ongoing-valet", permanent: true },
      { source: "/restaurants.html", destination: "/services/ongoing-valet", permanent: true },
      { source: "/hospitals.html", destination: "/services/ongoing-valet", permanent: true },
      { source: "/offices.html", destination: "/services/ongoing-valet", permanent: true },
      { source: "/parking.html", destination: "/services/event-parking-management", permanent: true },
      { source: "/faq.html", destination: "/services/special-event-valet", permanent: true },
      { source: "/tickets.html", destination: "/contact#guests", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
