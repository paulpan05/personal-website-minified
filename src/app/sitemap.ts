import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// Only the homepage is indexable; study subdomains are public but
// noindex and stay out of the sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }]
}
