import type { Metadata } from 'next';

import PageHeader from '@/components/PageHeader';
import MainContent from '@/components/human/soft/MainContent';
import SpecsTable from '@/components/human/soft/SpecsTable';
import ContactSection from '@/components/ContactSection';

import {
  HUMAN_SOFT_CONTENT,
} from '@/data/regional/products/human-soft';

export const metadata: Metadata =
  HUMAN_SOFT_CONTENT.metadata;

export default function Page() {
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

        {/* 共用表單 */}
        <ContactSection />

      </div>
    </div>
  );
}