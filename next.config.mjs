/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export → produces ./out, which Capacitor packages into the native
  // apps (and which also deploys to any static web host).
  output: 'export',
  images: { unoptimized: true },
}

export default nextConfig
