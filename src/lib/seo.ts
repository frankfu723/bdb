import type { Metadata } from 'next';

import {
  SITE_URL,
  SITE_INDEXABLE,
  SITE_OG_LOCALE,
  SITE_DESCRIPTION,
  COMPANY_NAME,
} from '@/config/site';

// ==================================================
// PAGE METADATA
// ==================================================

export function createPageMetadata(
  path: string,
  page: Metadata = {},
  available = true,
): Metadata {

  const canonical =
    SITE_URL && available
      ? new URL(path, SITE_URL).href
      : undefined;

  const title =
    typeof page.title === 'string'
      ? page.title
      : COMPANY_NAME;

  const description =
    page.description ?? SITE_DESCRIPTION;

  return {
    ...page,

    title,

    description,

    ...(canonical
      ? {
          alternates: {
            ...page.alternates,
            canonical,
          },
        }
      : {}),

    ...(!SITE_INDEXABLE || !available
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),

    openGraph: {
      type: 'website',

      locale: SITE_OG_LOCALE,

      siteName: COMPANY_NAME,

      title,

      description,

      ...page.openGraph,

      ...(canonical
        ? {
            url: canonical,
          }
        : {}),
    },
  };
}