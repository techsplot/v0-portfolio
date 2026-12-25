import type { MetadataRoute } from "next"
import { site } from "@/data/site"

// The GitHub Pages export needs this.
export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work", "/writing"].map((path) => ({ url: `${site.url}${path}` }))
}
