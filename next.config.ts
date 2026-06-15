import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Birden fazla lockfile uyarısını sustur: kök bu proje
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
