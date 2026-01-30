/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true, // keep true for VPS hosting
  },
  // Optional if you want a custom URL prefix for static files
  assetPrefix: 'https://aapvex.com',
};

export default nextConfig;
