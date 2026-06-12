/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['three'],
  // All event images are served locally from public/images/events
  images: {},
};

export default nextConfig;
