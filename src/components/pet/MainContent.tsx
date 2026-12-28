import Link from 'next/link';
import Image from 'next/image';
import { IS_CHINA } from '@/config/site';
import { PET_OXY_PRODUCT_IMAGES } from '@/data/regional/products/pet-oxy';

import {
  ArrowRightIcon,
  BuildingOffice2Icon,
  BuildingStorefrontIcon,
  CpuChipIcon,
  HeartIcon,
  HomeModernIcon,
  InformationCircleIcon,
  PlusIcon,
  ShieldCheckIcon,
  Squares2X2Icon,
} from '@heroicons/react/24/outline';

import {
  PET_OXY_CONTENT,
  PET_OXY_HIGHLIGHTS,
  PET_OXY_APPLICATIONS,
  PET_OXY_FEATURES,
  PET_OXY_VENUES,
  PET_OXY_FAQ,
} from '@/data/regional/products/pet-oxy';

// ==================================================
// REGIONAL CONTENT
// ==================================================

const CONTENT = PET_OXY_CONTENT;

const HIGHLIGHTS = PET_OXY_HIGHLIGHTS;

const APPLICATIONS = PET_OXY_APPLICATIONS;

const SUITABILITY = PET_OXY_FAQ;

// ==================================================
// ICON MAPPING
// ==================================================

const FEATURE_ICONS = {
  oxygen: CpuChipIcon,
  chambers: Squares2X2Icon,
  safety: ShieldCheckIcon,
};

const VENUE_ICONS = {
  clinic: BuildingOffice2Icon,
  rehabilitation: HeartIcon,
  care: ShieldCheckIcon,
  boarding: HomeModernIcon,
  kennels: BuildingStorefrontIcon,
  professional: Squares2X2Icon,
};

const FEATURES = PET_OXY_FEATURES.map((item) => ({
  ...item,
  Icon: FEATURE_ICONS[item.icon],
}));

const VENUES = PET_OXY_VENUES.map((item) => ({
  ...item,
  Icon: VENUE_ICONS[item.icon],
}));

// ==================================================
// SHARED STYLES
// ==================================================

const CONTAINER =
  'mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12';

const SECTION_SPACING =
  'py-12 sm:py-14 lg:py-16';

// ==================================================
// SECTION HEADING
// ==================================================

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl">

      <div className="flex items-center gap-3">

        <span
          aria-hidden="true"
          className={`h-px w-7 shrink-0 ${
            light ? 'bg-[#91B6A7]' : 'bg-[#557D6C]'
          }`}
        />

        <p
          className={`
            text-[11px] font-semibold uppercase
            tracking-[0.2em] sm:text-xs
            ${light ? 'text-[#91B6A7]' : 'text-[#557D6C]'}
          `}
        >
          {eyebrow}
        </p>

      </div>

      <h2
        className={`
          mt-4 text-[30px] font-semibold
          leading-[1.4] tracking-tight
          sm:text-[36px] lg:text-[40px]
          ${light ? 'text-white' : 'text-[#0C3028]'}
        `}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`
            mt-4 text-base leading-[1.85]
            sm:text-[17px]
            ${light ? 'text-[#C5D8D0]' : 'text-[#64736B]'}
          `}
        >
          {description}
        </p>
      )}

    </div>
  );
}

// ==================================================
// MAIN CONTENT
// ==================================================

export default function MainContent() {
  return (
    <div className="w-full bg-white font-sans text-[#33443D]">

      {/* ==================================================
          PRODUCT INTRODUCTION
      ================================================== */}

      <section className="border-y border-[#E1E8E3] bg-[#F1F5F2]">

        <div className={`${CONTAINER} ${SECTION_SPACING}`}>

          <div
            className="
              grid items-start gap-6
              lg:grid-cols-[1.1fr_0.9fr]
              lg:gap-12
            "
          >

            {/* Product Heading */}

            <div className="min-w-0">

              <div className="flex items-center gap-3">

                <span
                  aria-hidden="true"
                  className="h-px w-8 shrink-0 bg-[#557D6C]"
                />

                <p
                  className="
                    text-[11px] font-semibold uppercase
                    tracking-[0.22em] text-[#557D6C]
                    sm:text-xs
                  "
                >
                  Professional Veterinary Systems
                </p>

              </div>

              <h2
                className="
                  mt-5 text-[32px] font-semibold
                  leading-[1.4] tracking-tight
                  text-[#0C3028]
                  sm:text-[40px] lg:text-[46px]
                "
              >
                {CONTENT.introduction.titlePrimary}

                <span className="block text-[#557D6C]">
                  {CONTENT.introduction.titleSecondary}
                </span>

              </h2>

            </div>

            {/* Product Description */}

            <div className="min-w-0 lg:pt-7">

              <p
                className="
                  text-base leading-[1.85]
                  text-[#64736B] sm:text-[17px]
                "
              >
                {CONTENT.introduction.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">

                <Link
                  href="/customer-service#contact"
                  className="
                    group inline-flex items-center
                    gap-3 rounded-sm
                    border border-[#0C3028]
                    px-5 py-3 text-sm font-semibold
                    text-[#0C3028] transition-colors
                    hover:bg-[#0C3028] hover:text-white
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
                    inline-flex items-center gap-2
                    text-sm font-medium text-[#557D6C]
                    transition-colors hover:text-[#0C3028]
                  "
                >
                  {CONTENT.introduction.viewSpecs}

                  <ArrowRightIcon
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0"
                  />

                </Link>

              </div>

            </div>

          </div>

          {/* Product Highlights */}

          <div
            className="
              mt-8 grid grid-cols-2
              overflow-hidden rounded-md
              border border-[#DCE5DF]
              bg-white
              lg:mt-10 lg:grid-cols-4
            "
          >

            {HIGHLIGHTS.map((item, index) => (
              <div
                key={item.label}
                className={`
                  min-w-0 px-4 py-5
                  sm:px-6 sm:py-7 lg:px-7
                  ${index % 2 === 0 ? 'border-r' : ''}
                  ${index < 2 ? 'border-b lg:border-b-0' : ''}
                  ${index === 1 ? 'lg:border-r' : ''}
                  border-[#E1E8E3]
                `}
              >

                <div className="flex flex-wrap items-baseline gap-x-1.5">

                  <span
                    className="
                      text-[22px] font-semibold
                      tracking-tight tabular-nums
                      text-[#0C3028]
                      sm:text-[30px] lg:text-[32px]
                    "
                  >
                    {item.value}
                  </span>

                  {item.unit && (
                    <span
                      className="
                        text-sm font-medium
                        text-[#557D6C] sm:text-base
                      "
                    >
                      {item.unit}
                    </span>
                  )}

                </div>

                <p
                  className="
                    mt-3 text-sm font-semibold
                    text-[#0C3028] sm:text-base
                  "
                >
                  {item.label}
                </p>

                <p
                  className="
                    mt-1.5 text-[11px] leading-relaxed
                    text-[#64736B] sm:text-xs
                  "
                >
                  {item.en}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ==================================================
          INTEGRATED CARE & CORE FEATURES
      ================================================== */}

      <section className={`bg-white ${SECTION_SPACING}`}>

        <div className={CONTAINER}>

          <SectionHeading
            eyebrow="Integrated Care"
            title={CONTENT.integratedCare.title}
          />

          {/* Hyperbaric Oxygen & ICU */}

          <div
            className="
              mt-7 grid overflow-hidden
              rounded-md border border-[#DCE5DF]
              sm:grid-cols-2
            "
          >

            {APPLICATIONS.map((item, index) => (
              <article
                key={item.title}
                className={`
                  min-w-0 p-5 sm:p-7
                  ${
                    index === 0
                      ? 'border-b border-[#DCE5DF] sm:border-b-0 sm:border-r'
                      : ''
                  }
                `}
              >

                <p
                  className="
                    text-[11px] font-semibold uppercase
                    tracking-[0.15em] text-[#557D6C]
                    sm:text-xs
                  "
                >
                  {item.en}
                </p>

                <h3
                  className="
                    mt-2 text-[22px] font-semibold
                    tracking-tight text-[#0C3028]
                    sm:text-[25px]
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    mt-3 text-[17px] font-semibold
                    tabular-nums text-[#557D6C]
                  "
                >
                  {item.metric}
                </p>

                <p
                  className="
                    mt-3 text-[15px] leading-[1.85]
                    text-[#64736B] sm:text-base
                  "
                >
                  {item.desc}
                </p>

              </article>
            ))}

          </div>

          <div
            className="
              mt-4 flex items-start gap-2.5
              text-[13px] leading-[1.8] text-[#64736B]
            "
          />

          {/* Core Features */}

          <div
            className="
              mt-8 grid divide-y divide-[#E1E8E3]
              border-y border-[#DCE5DF]
              md:grid-cols-3 md:divide-x md:divide-y-0
            "
          >

            {FEATURES.map((item, index) => (
              <article
                key={item.title}
                className={`
                  min-w-0 py-6 md:px-5 lg:px-7
                  ${index === 0 ? 'md:pl-0 lg:pl-0' : ''}
                `}
              >

                <item.Icon
                  aria-hidden="true"
                  className="h-8 w-8 text-[#557D6C]"
                />

                <p
                  className="
                    mt-3 text-[11px] font-semibold
                    uppercase tracking-[0.12em]
                    text-[#557D6C]
                  "
                >
                  {item.en}
                </p>

                <h3
                  className="
                    mt-2 text-[20px] font-semibold
                    leading-[1.5] tracking-tight
                    text-[#0C3028] sm:text-[21px]
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    mt-3 text-[15px] leading-[1.85]
                    text-[#64736B]
                  "
                >
                  {item.desc}
                </p>

              </article>
            ))}

          </div>

        </div>

      </section>
      
      {/* ==================================================
          SMART CONTROL SYSTEM
      ================================================== */}

      <section className={`bg-[#F1F5F2] ${SECTION_SPACING}`}>

        <div className={CONTAINER}>

          <div className="
            grid items-center gap-8
            lg:grid-cols-[1.2fr_0.8fr]
            lg:gap-12
          ">

            {/* CONTROL PANEL IMAGE */}

            <div className="
              relative aspect-video w-full
              overflow-hidden rounded-md
              bg-[#E5E7E6]
            ">

              <Image
                src={PET_OXY_PRODUCT_IMAGES.control}
                alt={
                  IS_CHINA
                    ? '宠物高压氧舱智能控制面板'
                    : '寵物高壓氧艙智慧控制面板'
                }
                fill
                unoptimized
                className="object-contain"
              />

            </div>

            {/* CONTROL SYSTEM INFORMATION */}

            <div className="min-w-0">

              <SectionHeading
                eyebrow="Smart Control System"
                title={
                  IS_CHINA
                    ? '智能控制，双舱独立运行'
                    : '智慧控制，雙艙獨立運行'
                }
                description={
                  IS_CHINA
                    ? '通过触控操作界面，整合双舱压力、温度、氧气供应及多项护理功能，实现集中化设备管理。'
                    : '透過觸控操作介面，整合雙艙壓力、溫度、氧氣供應及多項照護功能，實現集中化設備管理。'
                }
              />

              <div className="
                mt-6 divide-y divide-[#DCE5DF]
                border-y border-[#DCE5DF]
              ">

                {(
                  IS_CHINA
                    ? [
                        'A / B 双舱独立控制',
                        '压力、温度与氧气状态显示',
                        'ICU、光疗及环境管理',
                      ]
                    : [
                        'A / B 雙艙獨立控制',
                        '壓力、溫度與氧氣狀態顯示',
                        'ICU、光療及環境管理',
                      ]
                ).map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-3 py-4"
                  >

                    <span className="
                      h-1.5 w-1.5 shrink-0
                      rounded-full bg-[#557D6C]
                    " />

                    <p className="
                      text-[15px] font-medium
                      text-[#0C3028]
                    ">
                      {item}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ==================================================
          APPLICATION VENUES
      ================================================== */}

      <section className={`bg-[#0C3028] ${SECTION_SPACING}`}>

        <div className={CONTAINER}>

          <SectionHeading
            eyebrow="Built for Animal Care"
            title={CONTENT.venues.title}
            light
          />

          <div
            className="
              mt-6 grid grid-cols-2 gap-px
              overflow-hidden rounded-md
              border border-white/15
              bg-white/10 sm:grid-cols-3
            "
          >

            {VENUES.map((venue) => (
              <article
                key={venue.title}
                className="
                  flex min-w-0 flex-col gap-3
                  bg-[#0C3028] p-4
                  sm:flex-row sm:items-center
                  sm:p-5 lg:p-6
                "
              >

                <venue.Icon
                  aria-hidden="true"
                  className="h-6 w-6 shrink-0 text-[#91B6A7]"
                />

                <div className="min-w-0">

                  <h3
                    className="
                      text-[15px] font-semibold
                      leading-relaxed text-white
                      sm:text-[17px]
                    "
                  >
                    {venue.title}
                  </h3>

                  <p
                    className="
                      mt-1 text-xs leading-relaxed
                      text-[#C5D8D0]
                    "
                  >
                    {venue.en}
                  </p>

                </div>

              </article>
            ))}

          </div>

          <p
            className="
              mt-4 text-[13px] leading-[1.85]
              text-[#C5D8D0]
            "
          >
            {CONTENT.venues.notice}
          </p>

        </div>

      </section>

      {/* ==================================================
          FAQ
      ================================================== */}

      <section className={`bg-white ${SECTION_SPACING}`}>

        <div className={CONTAINER}>

          <div
            className="
              grid items-start gap-6
              lg:grid-cols-[0.8fr_1.2fr]
              lg:gap-12
            "
          >

            {/* FAQ Heading */}

            <div className="min-w-0">

              <SectionHeading
                eyebrow="Suitability & Safety"
                title={CONTENT.faq.title}
                description={CONTENT.faq.description}
              />

              <Link
                href="/customer-service#precautions"
                className="
                  group mt-5 inline-flex items-center
                  gap-3 text-sm font-medium
                  text-[#557D6C] hover:text-[#0C3028]
                "
              >
                {CONTENT.faq.precautions}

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

            {/* FAQ Accordion */}

            <div
              className="
                overflow-hidden rounded-md
                border border-[#DCE5DF]
                bg-white
              "
            >

              {SUITABILITY.map((item) => (
                <details
                  key={item.question}
                  className="
                    group/faq border-b border-[#E1E8E3]
                    last:border-b-0 open:bg-[#F8FAF8]
                  "
                >

                  <summary
                    className="
                      flex cursor-pointer list-none
                      items-center justify-between
                      gap-4 px-5 py-4
                      text-[15px] font-semibold
                      leading-[1.7] text-[#0C3028]
                      transition-colors
                      hover:bg-[#F5F8F6]
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-offset-[-3px]
                      focus-visible:outline-[#557D6C]
                      sm:px-6 sm:py-5 sm:text-base
                      [&::-webkit-details-marker]:hidden
                    "
                  >

                    <span className="min-w-0">
                      {item.question}
                    </span>

                    <PlusIcon
                      aria-hidden="true"
                      className="
                        h-5 w-5 shrink-0 text-[#557D6C]
                        transition-transform
                        group-open/faq:rotate-45
                        motion-reduce:transition-none
                      "
                    />

                  </summary>

                  <div className="px-5 pb-5 sm:px-6">

                    <p
                      className="
                        border-l-2 border-[#91B6A7]
                        pl-4 text-[15px] leading-[1.85]
                        text-[#64736B]
                      "
                    >
                      {item.answer}
                    </p>

                  </div>

                </details>
              ))}

            </div>

          </div>

          {/* Disclaimer */}

          <div
            className="
              mt-6 flex items-start gap-2.5
              border-t border-[#E1E8E3] pt-4
            "
          >

            <InformationCircleIcon
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-[#557D6C]"
            />

            <p
              className="
                text-[13px] leading-[1.85]
                text-[#64736B]
              "
            >
              {CONTENT.faq.disclaimer}

              <Link
                href="/disclaimer"
                className="
                  mx-1 font-medium text-[#0C3028]
                  underline underline-offset-4
                  hover:text-[#557D6C]
                "
              >
                {CONTENT.faq.disclaimerLink}
              </Link>
              。
            </p>

          </div>

        </div>

      </section>

    </div>
  );
}