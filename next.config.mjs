/** @type {import('next').NextConfig} */
const nextConfig = {
  // typedRoutes removed: causes excessive type generation that saturates RAM on dev server
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/aida-public/**",
      },
    ],
  },
};

export default nextConfig;
