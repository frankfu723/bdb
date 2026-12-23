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
  '/locations/pet',
  {
    title: IS_CHINA
      ? '宠物高压氧舱服务网点'
      : '寵物高壓氧艙服務據點',

    description: IS_CHINA
      ? '宠物高压氧舱相关服务网点与专业护理场所。'
      : '寵物高壓氧艙相關服務據點與專業照護場域。',
  },
  LOCATION_AVAILABILITY.enabled,
);

// ==================================================
// PET LOCATIONS LAYOUT
// ==================================================

export default function PetLocationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}