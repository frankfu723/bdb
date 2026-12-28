import PageHeader from '@/components/PageHeader';
import MainContent from '@/components/pet/MainContent';
import SpecsTable from '@/components/pet/SpecsTable';
import ContactSection from '@/components/ContactSection';

import HomeOxygenProduct from './HomeOxygenProduct';
import ProductGallery from '@/components/pet/ProductGallery';

import {
  PET_OXY_CONTENT,
} from '@/data/regional/products/pet-oxy';

import {
  PET_HOME_OXY,
} from '@/data/regional/products/pet-home-oxy';

// ==================================================
// METADATA
// ==================================================

export const metadata = PET_HOME_OXY
  ? {
      ...PET_OXY_CONTENT.metadata,

      title: '宠物氧舱｜硕电 Soartech',

      description:
        '硕电 Soartech 宠物氧舱产品系列，涵盖专业宠物高压氧舱与 ICU 整合设备，以及家用宠物氧舱产品。',
    }
  : PET_OXY_CONTENT.metadata;

// ==================================================
// PAGE
// ==================================================

export default function Page() {
  return (
    <div className="w-full font-sans">

      <div className="max-w-6xl mx-auto px-6">

        {/* ==========================================
            PAGE HEADER
        ========================================== */}

        <section className="bg-white pt-16 md:pt-24">

          <PageHeader
            title={
              PET_HOME_OXY
                ? '宠物氧舱'
                : PET_OXY_CONTENT.pageHeader.title
            }
            subtitle={
              PET_HOME_OXY
                ? 'Pet Oxygen Chambers'
                : PET_OXY_CONTENT.pageHeader.subtitle
            }
          />

        </section>

        {/* ==========================================
            PRODUCT NAVIGATION
            CHINA ONLY
        ========================================== */}

        {PET_HOME_OXY && (
          <nav
            aria-label="宠物氧舱产品系列"
            className="
              mt-10
              flex flex-wrap items-center
              justify-center
              gap-x-5 gap-y-3
              border-y border-[#E1E8E3]
              py-5
              sm:gap-x-8
            "
          >
            <a
              href="#professional-oxygen"
              className="
                text-sm font-medium
                text-[#0C3028]
                transition-colors
                hover:text-[#557D6C]
                sm:text-base
              "
            >
              专业宠物高压氧舱
            </a>

            <span
              aria-hidden="true"
              className="text-[#CCD6D0]"
            >
              /
            </span>

            <a
              href="#home-oxygen"
              className="
                text-sm font-medium
                text-[#0C3028]
                transition-colors
                hover:text-[#557D6C]
                sm:text-base
              "
            >
              {PET_HOME_OXY.name}
            </a>
          </nav>
        )}

        {/* ==========================================
            PROFESSIONAL PET OXYGEN CHAMBER
        ========================================== */}

        <section
          id="professional-oxygen"
          className="mt-16 mb-16 scroll-mt-36"
        >
          <ProductGallery />
          
          <MainContent />
        </section>

        {/* ==========================================
            TECHNICAL SPECIFICATIONS
        ========================================== */}

        <section className="mb-14 md:mb-16">
          <SpecsTable />
        </section>

        {/* ==========================================
            HOME PET OXYGEN CHAMBER
            CHINA ONLY
        ========================================== */}

        {PET_HOME_OXY && (
          <div className="mb-14 md:mb-16">

            <HomeOxygenProduct
              product={PET_HOME_OXY}
            />

          </div>
        )}

        {/* ==========================================
            CONTACT
        ========================================== */}

        <ContactSection />

      </div>

    </div>
  );
}