import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import VideosClient from './VideosClient';

import {
  RESOURCE_AVAILABILITY,
} from '@/data/regional/resources';

// ==================================================
// SEO METADATA
// ==================================================

export const metadata: Metadata =
  RESOURCE_AVAILABILITY.videos
    ? {
        title: '氧艙科普影音｜BDB International 寶的寶',

        description:
          '透過科普短影片，認識氧艙原理、寵物照護及相關產品知識。',
      }
    : {
        title: '页面未开放',

        robots: {
          index: false,
          follow: false,
        },
      };

// ==================================================
// VIDEOS PAGE
// ==================================================

export default function VideosPage() {
  if (!RESOURCE_AVAILABILITY.videos) {
    notFound();
  }

  return <VideosClient />;
}