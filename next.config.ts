import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Permit testing the development server from this LAN address.
  // Production serving does not use the dev HMR endpoint.
  allowedDevOrigins: ['192.168.137.1'],
};

export default nextConfig;
