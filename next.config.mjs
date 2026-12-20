/** @type {import('next').NextConfig} */
const nextConfig = {
  // Produces a fully static `out/` folder you can upload to Hostinger shared
  // hosting (public_html) via hPanel File Manager or FTP.
  output: "export",

  // Static export cannot use the on-demand image optimizer.
  images: { unoptimized: true },

  // Emit folder-style URLs (/about/index.html) so Apache serves them cleanly.
  trailingSlash: true,

  // No server; keep the build self-contained.
  reactStrictMode: true,
};

export default nextConfig;
