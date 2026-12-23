import type { Metadata } from 'next';

import { createPageMetadata } from '@/lib/seo';
import { IS_CHINA } from '@/config/site';

import {
  LOCATION_AVAILABILITY,
} from '@/data/regional/locations';

// ==================================================
// SEO METADATA
// ==================================================

export const metadata: Metadata = createPageMetadata(
  '/locations/human',
  {
    title: IS_CHINA
      ? '人用微压氧舱服务网点'
      : '人用微壓氧艙服務據點',

    description: IS_CHINA
      ? '人用微压氧舱相关服务网点与健康管理场所。'
      : '人用微壓氧艙相關服務據點與健康管理場域。',
  },
  LOCATION_AVAILABILITY.enabled,
);

// ==================================================
// HUMAN LOCATIONS LAYOUT
// ==================================================

export default function HumanLocationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}