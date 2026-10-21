// next.config.mjs

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // Lint runs as its own step (`npm run lint`); the in-build ESLint pass trips an
  // ESLint 9 cache-serialization bug with the Next flat config.
  eslint: { ignoreDuringBuilds: true },
  images: {
    unoptimized: true,
  },
  basePath: "",
  assetPrefix: "",
  trailingSlash: true,
  webpack: (config) => {
    config.resolve.fallback = { fs: false };
    return config;
  },
};

export default nextConfig;
