import type { MetadataRoute } from "next"
import { site } from "@/data/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work", "/writing"].map((path) => ({ url: `${site.url}${path}` }))
}
