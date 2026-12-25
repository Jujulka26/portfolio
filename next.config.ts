import type { NextConfig } from "next";
import { basePath } from "./lib/site";

// Built as plain files, so any host can serve it. GitHub Pages serves it from a folder, set by BASE_PATH.
const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  devIndicators: false,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
