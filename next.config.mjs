/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Addresses from the old site keep working.
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: false },
      { source: "/case-studies", destination: "/writing", permanent: false },
      { source: "/use-cases", destination: "/work", permanent: false },
    ]
  },
}

export default nextConfig
