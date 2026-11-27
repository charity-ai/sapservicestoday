/** Static export for Cloudflare Pages: `npm run build` writes the site to ./out */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
