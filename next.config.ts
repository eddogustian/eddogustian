import type { NextConfig } from "next";

const isStaticExport = process.env.STATIC_EXPORT === "true";
const pagesBasePath = process.env.PAGES_BASE_PATH || "";

const nextConfig: NextConfig = isStaticExport
  ? {
      output: "export",
      basePath: pagesBasePath || undefined,
      trailingSlash: true,
      images: {
        unoptimized: true,
      },
      turbopack: {
        rules: {
          "*.css": {
            loaders: ["@tailwindcss/turbopack"],
            as: "*.css",
          },
        },
      },
    }
  : {
      output: "standalone",
      cacheComponents: true,
      partialPrefetching: true,
      turbopack: {
        rules: {
          "*.css": {
            loaders: ["@tailwindcss/turbopack"],
            as: "*.css",
          },
        },
      },
    };

export default nextConfig;
