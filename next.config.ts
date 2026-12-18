import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: { globalNotFound: true },
  async redirects() {
    const taxonomyPaths = [
      "tags", "categories",
      ...["dashboard", "data-engineering", "fastapi", "financial-analytics", "full-stack",
        "machine-learning", "personal-finance", "react", "self-hosted", "sqlite", "data",
        "iot", "kafka", "querying", "sensor", "streams", "programming", "troubleshooting",
        "yak-shaving", "aggregation"].map((tag) => `tags/${tag}`),
      ...["data-engineering", "personal-projects", "programming", "data-management",
        "stream-processing", "research", "iot"].map((category) => `categories/${category}`),
    ];
    return [
      ...["", "/es-co"].flatMap((prefix) => taxonomyPaths.map((path) => ({
        source: `${prefix}/${path}`,
        destination: `${prefix}/ideas`,
        permanent: true,
      }))),
      {
        source: "/phd/dissertation",
        destination: "https://cloud.ilabt.imec.be/index.php/s/83jpXHMdsQ4Cem9",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
