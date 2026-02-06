/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['openstreetmap.org'],
  },
}

module.exports = nextConfig
