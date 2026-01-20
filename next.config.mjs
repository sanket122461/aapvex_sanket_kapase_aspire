const isProd = process.env.NODE_ENV === "production";

const nextConfig = {
  output: "export",
  basePath: isProd ? "/AAPVEX" : "",
  assetPrefix: isProd ? "/AAPVEX/" : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
