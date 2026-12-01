import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        source: "/phd/dissertation",
        destination: "https://cloud.ilabt.imec.be/index.php/s/83jpXHMdsQ4Cem9",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
