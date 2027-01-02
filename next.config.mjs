/** @type {import('next').NextConfig} */
const securityHeaders = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
];

const nextConfig = {
  poweredByHeader: false,
  // Next 15 streams <title>, description and canonical into <body> on dynamic pages.
  // Every page here is dynamic, so keep them in <head> for all visitors and crawlers.
  htmlLimitedBots: /.*/,
  async redirects() {
    return [
      {
        source: "/coast-fire-calc",
        destination: "/",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/",
        headers: securityHeaders,
      },
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // Allow personal-finance blogs and newsletters to iframe the widget.
        // Do not set X-Frame-Options on these routes.
        source: "/embed/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors *",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
