import type { NextConfig } from "next";

const config: NextConfig = {
  redirects() {
    return [{ source: "/", destination: "/v3", permanent: false }];
  },
  images: {
    deviceSizes: [390, 640, 768, 828, 1080, 1280, 1440, 1920, 2560],
    qualities: [63, 75],
  },
};

export default config;
