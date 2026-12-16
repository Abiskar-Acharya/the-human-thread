/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['three'],
  // Event visuals are served locally from public/images/cards-3d and public/images/plates
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: 'inline',
  },
};

export default nextConfig;
