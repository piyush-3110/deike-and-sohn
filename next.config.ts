import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/blank",
        destination: "/ueber-uns",
        permanent: true,
      },
      {
        source: "/kopie-von-kontakt",
        destination: "/impressum",
        permanent: true,
      },
      {
        source: "/kopie-von-impressum",
        destination: "/agb",
        permanent: true,
      },
      {
        source: "/datenschutzerkl%C3%A4rung",
        destination: "/datenschutz",
        permanent: true,
      },
      {
        source: "/datenschutzerkl%C3%A4rung-1",
        destination: "/datenschutz",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
