import PageHeader from '@/components/PageHeader';
import MainContent from '@/components/pet/MainContent';
import SpecsTable from '@/components/pet/SpecsTable';
import ContactSection from '@/components/ContactSection';

import { PET_OXY_CONTENT } from '@/data/regional/products/pet-oxy';

export const metadata = PET_OXY_CONTENT.metadata;

export default function Page() {
  return (
    <div className="w-full">

      <div className="max-w-6xl mx-auto px-6">

        {/* PAGE HEADER */}
        <section className="bg-white pt-16 md:pt-24">

          <PageHeader
            title={PET_OXY_CONTENT.pageHeader.title}
            subtitle={PET_OXY_CONTENT.pageHeader.subtitle}
          />

        </section>

        {/* MAIN CONTENT */}
        <section className="mt-16 mb-16">
          <MainContent />
        </section>

        {/* TECHNICAL SPECIFICATIONS */}
        <section className="mb-14 md:mb-16">
          <SpecsTable />
        </section>

        {/* CONTACT */}
        <ContactSection />

      </div>

    </div>
  );
}