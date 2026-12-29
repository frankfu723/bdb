import type { Metadata } from 'next';

import { IS_CHINA } from '@/config/site';
import ChinaHomePage from '@/components/home/ChinaHomePage';
import TaiwanHomePage from '@/components/home/TaiwanHomePage';

import { CN_HOME } from '@/data/regional/cn-home';
import { HOME_CONTENT } from '@/data/regional/home';

export const metadata: Metadata = IS_CHINA
  ? CN_HOME.metadata
  : HOME_CONTENT.metadata;

export default function HomePage() {
  return IS_CHINA ? <ChinaHomePage /> : <TaiwanHomePage />;
}
