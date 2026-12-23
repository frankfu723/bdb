import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import NewsClient from './NewsClient';

import {
  RESOURCE_AVAILABILITY,
} from '@/data/regional/resources';

export const metadata: Metadata =
  RESOURCE_AVAILABILITY.news
    ? {
        title: '新聞報導｜BDB International 寶的寶',

        description:
          '彙整氧艙相關媒體報導、產業資訊與公開新聞內容。',
      }
    : {
        title: '页面未开放',

        robots: {
          index: false,
          follow: false,
        },
      };

export default function NewsPage() {
  if (!RESOURCE_AVAILABILITY.news) {
    notFound();
  }

  return <NewsClient />;
}