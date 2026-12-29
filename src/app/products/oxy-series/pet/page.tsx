
import Link from 'next/link';

import {
  ArrowRightIcon,
} from '@heroicons/react/24/outline';

import { IS_CHINA } from '@/config/site';

import PageHeader from '@/components/PageHeader';
import MainContent from '@/components/pet/MainContent';
import SpecsTable from '@/components/pet/SpecsTable';
import ProductGallery from '@/components/pet/ProductGallery';

import HomeOxygenProduct from './HomeOxygenProduct';

import {
  PET_OXY_CONTENT,
  PET_OXY_HIGHLIGHTS,
} from '@/data/regional/products/pet-oxy';

import {
  PET_HOME_OXY,
} from '@/data/regional/products/pet-home-oxy';

// ==================================================
// CONTENT & STYLES
// ==================================================

const CONTENT = PET_OXY_CONTENT;

const TW_CONTAINER =
  'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12';

// ==================================================
// METADATA
// ==================================================

export const metadata = IS_CHINA && PET_HOME_OXY
  ? {
      ...PET_OXY_CONTENT.metadata,

      title: '宠物氧舱｜硕电 Soartech',

      description:
        '硕电 Soartech 宠物氧舱产品系列，涵盖专业宠物高压氧舱与 ICU 整合设备，以及家用宠物氧舱产品。',
    }
  : PET_OXY_CONTENT.metadata;

// ==================================================
// TAIWAN PRODUCT HERO
// ==================================================

function TaiwanProductHero() {
  return (
    <section
      id="professional-oxygen"
      className="
        scroll-mt-28
        border-b border-[#E1E8E3]
        bg-white
      "
    >

      <div className={`
        ${TW_CONTAINER}
        py-10 sm:py-14 lg:py-16
      `}>

        <div className="
          grid items-center gap-8
          lg:grid-cols-[1.15fr_0.85fr]
          lg:gap-12 xl:gap-16
        ">

          {/* ======================================
              PRODUCT INFORMATION
          ====================================== */}

          <div className="
            min-w-0 lg:order-2
          ">

            <p className="
              text-[11px] font-semibold
              uppercase tracking-[0.18em]
              text-[#557D6C]
              sm:text-xs
            ">
              Professional Veterinary Systems
            </p>

            <h1 className="
              mt-4 text-[34px]
              font-semibold leading-[1.3]
              tracking-tight text-[#0C3028]
              sm:text-[42px]
              xl:text-[48px]
            ">
              {CONTENT.pageHeader.title}
            </h1>

            <p className="
              mt-3 text-sm font-medium
              text-[#557D6C]
              sm:text-base
            ">
              {CONTENT.pageHeader.subtitle}
            </p>

            <div className="
              my-6 h-px w-12
              bg-[#91B6A7]
            " />

            <h2 className="
              text-[24px] font-semibold
              leading-[1.4] tracking-tight
              text-[#0C3028]
              sm:text-[28px]
            ">

              {CONTENT.introduction.titlePrimary}

              <span className="
                mt-1 block text-[18px]
                font-medium text-[#557D6C]
                sm:text-xl
              ">
                {CONTENT.introduction.titleSecondary}
              </span>

            </h2>

            <p className="
              mt-5 text-[15px]
              leading-[1.9] text-[#64736B]
              sm:text-[16px]
            ">
              {CONTENT.introduction.description}
            </p>

            {/* PRODUCT ACTIONS */}

            <div className="
              mt-7 flex flex-wrap
              items-center gap-3
            ">

              <Link
                href="/customer-service#contact"
                className="
                  group inline-flex items-center
                  justify-center gap-4
                  rounded-md bg-[#0C3028]
                  px-5 py-3.5
                  text-sm font-semibold text-white
                  transition-colors
                  hover:bg-[#163F34]
                "
              >

                {CONTENT.introduction.inquiry}

                <ArrowRightIcon
                  aria-hidden="true"
                  className="
                    h-4 w-4 shrink-0
                    transition-transform
                    group-hover:translate-x-1
                    motion-reduce:transition-none
                  "
                />

              </Link>

              <Link
                href="#specifications"
                className="
                  group inline-flex items-center
                  justify-center gap-3
                  rounded-md
                  border border-[#DCE5DF]
                  px-5 py-3.5
                  text-sm font-semibold
                  text-[#0C3028]
                  transition-colors
                  hover:border-[#557D6C]
                  hover:bg-[#F1F5F2]
                "
              >

                {CONTENT.introduction.viewSpecs}

                <ArrowRightIcon
                  aria-hidden="true"
                  className="
                    h-4 w-4 shrink-0
                    transition-transform
                    group-hover:translate-x-1
                    motion-reduce:transition-none
                  "
                />

              </Link>

            </div>

            <Link
              href="#home-oxygen"
              className="
                mt-5 inline-flex items-center gap-2
                text-sm font-semibold text-[#557D6C]
                transition-colors hover:text-[#0C3028]
              "
            >
              查看家用寵物氧艙

              <ArrowRightIcon
                aria-hidden="true"
                className="h-4 w-4"
              />

            </Link>

          </div>

          {/* ======================================
              PRODUCT GALLERY
          ====================================== */}

          <div className="
            min-w-0 lg:order-1
          ">

            <ProductGallery />

          </div>

        </div>

        {/* ==========================================
            CORE PRODUCT HIGHLIGHTS
        ========================================== */}

        <div className="
          mt-8 grid grid-cols-2
          gap-px overflow-hidden
          rounded-xl border border-[#DCE5DF]
          bg-[#DCE5DF]
          sm:mt-10
          lg:grid-cols-4
        ">

          {PET_OXY_HIGHLIGHTS.map((item) => (

            <div
              key={item.label}
              className="
                min-w-0 bg-[#F1F5F2]
                px-4 py-5
                sm:px-6 sm:py-7
                lg:px-7
              "
            >

              <div className="
                flex flex-wrap
                items-baseline gap-x-1.5
              ">

                <span className="
                  text-[24px] font-semibold
                  tracking-tight tabular-nums
                  text-[#0C3028]
                  sm:text-[30px]
                  xl:text-[32px]
                ">
                  {item.value}
                </span>

                {item.unit && (
                  <span className="
                    text-sm font-medium
                    text-[#557D6C]
                    sm:text-base
                  ">
                    {item.unit}
                  </span>
                )}

              </div>

              <p className="
                mt-2 text-sm font-semibold
                text-[#0C3028]
                sm:text-base
              ">
                {item.label}
              </p>

              <p className="
                mt-1.5 text-[11px]
                leading-relaxed
                text-[#64736B]
                sm:text-xs
              ">
                {item.en}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

// ==================================================
// TAIWAN PAGE
// ==================================================

function TaiwanPetOxygenPage() {
  return (
    <div className="
      w-full bg-white
      font-sans text-[#33443D]
    ">

      <TaiwanProductHero />

      {/* SHARED PRODUCT FEATURES */}

      <MainContent showIntroduction={false} />

      {/* TECHNICAL SPECIFICATIONS */}

      <div className={`
        ${TW_CONTAINER}
        pb-10 sm:pb-14
      `}>

        <SpecsTable wide />

        {/* HOME PET OXYGEN CHAMBER */}

        <div className="mt-10 md:mt-14">

          <HomeOxygenProduct
            product={PET_HOME_OXY}
          />

        </div>

      </div>

    </div>
  );
}

// ==================================================
// REGIONAL PAGE
// ==================================================

export default function Page() {

  // TAIWAN

  if (!IS_CHINA) {
    return <TaiwanPetOxygenPage />;
  }

  // CHINA — EXISTING DESIGN

  return (
    <div className="w-full font-sans">

      <div className="max-w-6xl mx-auto px-6">

        {/* PAGE HEADER */}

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

        {/* PRODUCT NAVIGATION */}

        {PET_HOME_OXY && (

          <nav
            aria-label="宠物氧舱产品系列"
            className="
              mt-10
              flex flex-wrap items-center
              justify-center
              gap-x-5 gap-y-3
              border-y border-[#E1E8E3]
              py-5 sm:gap-x-8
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

        {/* PROFESSIONAL PET OXYGEN CHAMBER */}

        <section
          id="professional-oxygen"
          className="mt-16 mb-16 scroll-mt-36"
        >

          <ProductGallery />

          <MainContent />

        </section>

        {/* TECHNICAL SPECIFICATIONS */}

        <section className="mb-14 md:mb-16">

          <SpecsTable />

        </section>

        {/* HOME PET OXYGEN CHAMBER */}

        {PET_HOME_OXY && (

          <div className="mb-14 md:mb-16">

            <HomeOxygenProduct
              product={PET_HOME_OXY}
            />

          </div>

        )}

      </div>

    </div>
  );
}
