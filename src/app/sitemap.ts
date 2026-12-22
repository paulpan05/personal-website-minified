import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// Only the homepage is public and indexable; the study subdomains are private
// (Access-gated, noindex) and stays out of the sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }]
}
