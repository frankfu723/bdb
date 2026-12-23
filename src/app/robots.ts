import type { MetadataRoute } from 'next';

import {
  SITE_URL,
  SITE_INDEXABLE,
} from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/api/',
    },

    ...(SITE_URL && SITE_INDEXABLE
      ? {
          sitemap: `${SITE_URL}/sitemap.xml`,
        }
      : {}),
  };
}