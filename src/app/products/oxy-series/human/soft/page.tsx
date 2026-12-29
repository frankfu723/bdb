import type { Metadata } from 'next';

import PageHeader from '@/components/PageHeader';
import MainContent, {
  UsageSection,
} from '@/components/human/soft/MainContent';

import TaiwanHumanHero from '@/components/human/soft/TaiwanHumanHero';
import { IS_CHINA } from '@/config/site';
import SpecsTable from '@/components/human/soft/SpecsTable';

import {
  HUMAN_SOFT_CONTENT,
} from '@/data/regional/products/human-soft';

export const metadata: Metadata =
  HUMAN_SOFT_CONTENT.metadata;

function TaiwanHumanOxygenPage() {
  return (
    <div className="w-full bg-white font-sans">

      <div className="
        mx-auto w-full max-w-[1440px]
        px-5 sm:px-8 lg:px-12
      ">

        <TaiwanHumanHero />

        <div className="mt-16 md:mt-20">
          <MainContent
            showIntroduction={false}
            showUsage={false}
          />
        </div>

        <div className="mt-6 md:mt-10">
          <SpecsTable wide />
        </div>

        <div className="mb-16 mt-5 md:mb-20">
          <UsageSection />
        </div>

      </div>

    </div>
  );
}

export default function Page() {
  if (!IS_CHINA) {
    return <TaiwanHumanOxygenPage />;
  }

  return (
    <div className="w-full">
      <div className="max-w-6xl mx-auto px-6">

        {/* 頁面標題 */}
        <section className="bg-white pt-16 md:pt-24">
          <PageHeader
            title={HUMAN_SOFT_CONTENT.pageHeader.title}
            subtitle={HUMAN_SOFT_CONTENT.pageHeader.subtitle}
          />
        </section>

        {/* 主要資訊 */}
        <section className="mt-16 mb-16">
          <MainContent />
        </section>

        {/* 規格說明 */}
        <section className="mb-14 md:mb-16">
          <SpecsTable />
        </section>

      </div>
    </div>
  );
}