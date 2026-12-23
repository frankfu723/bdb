import type { MetadataRoute } from 'next';

import {
  IS_CHINA,
  SITE_LOCALE,
  COMPANY_NAME,
  SITE_DESCRIPTION,
  SITE_FAVICON,
  SITE_APPLE_ICON,
} from '@/config/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: COMPANY_NAME,

    short_name: IS_CHINA
      ? '硕电'
      : '寶的寶',

    description: SITE_DESCRIPTION,

    lang: SITE_LOCALE,

    id: '/',
    start_url: '/',
    scope: '/',

    display: 'standalone',

    background_color: '#ffffff',
    theme_color: '#ffffff',

    icons: [
      {
        src: SITE_FAVICON,
      },
      {
        src: SITE_APPLE_ICON,
      },
    ],
  };
}