// GitHub Pages serves plain files from a folder, so that build exports static pages.
// The normal build (Vercel, local) does not set GITHUB_PAGES.
const forGitHubPages = process.env.GITHUB_PAGES === "true"

/** @type {import('next').NextConfig} */
const nextConfig = forGitHubPages
  ? {
      output: "export",
      basePath: "/v0-portfolio",
      // Without this, links back to the home page ask for a file that does not exist.
      trailingSlash: true,
    }
  : {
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
