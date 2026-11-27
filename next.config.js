/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.gif": {
        loaders: ["file-loader"],
        as: "*.gif",
      },
    },
  },
};

module.exports = nextConfig;
