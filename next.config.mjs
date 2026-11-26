/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  redirects: async () => [
    { source: '/resume.html', destination: '/resume', permanent: true },
    { source: '/index.html', destination: '/', permanent: true },
  ],
};

export default nextConfig;
