/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Puts the CSS inside each page instead of a separate file the browser
  // must download before showing anything (faster first paint on mobile).
  experimental: {
    inlineCss: true,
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
