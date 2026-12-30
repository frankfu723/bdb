import type { MetadataRoute } from 'next';
import { CN_RFID_ACCESSORIES_HREF } from '@/data/regional/products/cn-rfid-catalog';

import { LIVESTOCK_EAR_TAG } from '@/data/regional/products/livestock';
import { PET_HOME_OXY } from '@/data/regional/products/pet-home-oxy';

import {
  SITE_URL,
  SITE_INDEXABLE,
  IS_CHINA,
} from '@/config/site';

import {
  RESOURCE_AVAILABILITY,
} from '@/data/regional/resources';

import {
  LOCATION_AVAILABILITY,
} from '@/data/regional/locations';

// ==================================================
// SHARED PAGES
// ==================================================

const MAIN_PAGES = [
  '/',
  '/about',
  '/customer-service',
  '/disclaimer',
  '/statement',
];

// ==================================================
// PRODUCT PAGES
// ==================================================

const PRODUCT_PAGES = [
  '/products/chip-series/pet',
  '/products/chip-series/auto',
  '/products/chip-series/semiconductor',
  '/products/oxy-series/pet',
  '/products/oxy-series/human/soft',
];

// ==================================================
// SITEMAP
// ==================================================

export default function sitemap(): MetadataRoute.Sitemap {

  if (!SITE_URL || !SITE_INDEXABLE) {
    return [];
  }

  const pages = [
    ...MAIN_PAGES,
    ...PRODUCT_PAGES,
  ];

  if (IS_CHINA) {
    pages.push('/products/chip-series/pet/glass-tube', CN_RFID_ACCESSORIES_HREF);
  }

  if (PET_HOME_OXY) {
    pages.push(PET_HOME_OXY.href);
  }

  if (LIVESTOCK_EAR_TAG?.images.length) {
    pages.push(LIVESTOCK_EAR_TAG.href);
  }

  if (RESOURCE_AVAILABILITY.papers) {
    pages.push('/resources/papers');
  }

  if (RESOURCE_AVAILABILITY.news) {
    pages.push('/resources/news');
  }

  if (RESOURCE_AVAILABILITY.videos) {
    pages.push('/resources/videos');
  }

  if (LOCATION_AVAILABILITY.enabled) {
    pages.push(
      '/locations/pet',
      '/locations/human',
    );
  }

  return [...new Set(pages)].map((path) => ({
    url: new URL(path, SITE_URL).href,
  }));
}