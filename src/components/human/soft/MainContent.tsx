
'use client';

import {
  PowerIcon,
  SunIcon,
  ShieldCheckIcon,
  Cog6ToothIcon,
  WifiIcon,
} from '@heroicons/react/24/outline';

import Image from 'next/image';
import { useState } from 'react';

import ProductCarousel from '@/components/ProductCarousel';
import ChamberInterior from '@/components/human/soft/ChamberInterior';
import { IS_CHINA } from '@/config/site';

import {
  HUMAN_SOFT_CONTENT,
  HUMAN_SOFT_IMAGES,
  HUMAN_SOFT_HIGHLIGHTS,
  HUMAN_SOFT_CONFIGURATIONS,
  HUMAN_SOFT_CONTROLS,
  HUMAN_SOFT_USAGE,
} from '@/data/regional/products/human-soft';

const t = (tw: string, cn: string) =>
  IS_CHINA ? cn : tw;

// ==================================================
// PRODUCT FEATURES
// ==================================================

const FEATURES = [
  {
    id: 'machine',

    eyebrow: 'INDEPENDENT CONTROL UNIT',

    tab: t('獨立主機', '独立主机'),

    title: t(
      '獨立整合式主機',
      '独立集成式主机',
    ),

    desc: t(
      '整合加壓、製氧、製冷及設備控制功能，提供一拖一與一拖二配置，依據不同場地及使用需求彈性選擇。',
      '集成加压、制氧、制冷及设备控制功能，提供一拖一与一拖二配置，根据不同场地及使用需求灵活选择。',
    ),

    image: HUMAN_SOFT_IMAGES.machine,

    alt: t('獨立主機', '独立主机'),
  },

  ...HUMAN_SOFT_HIGHLIGHTS
    .filter((item) => item.eyebrow !== 'WATER COOLING')
    .map((item) => ({
    ...item,

    id: item.eyebrow,

    tab:
      item.eyebrow === 'SMART CONTROL'
        ? t('智慧控制', '智能控制')
        : item.eyebrow === 'WATER COOLING'
          ? t('水冷空調', '水冷空调')
          : item.eyebrow === 'ERGONOMIC COMFORT'
            ? t('人體工學躺椅', '人体工学座椅')
            : t('TPU 艙體', 'TPU 舱体'),
  })),

  {
    id: 'interior',

    eyebrow: 'INTERIOR CONFIGURATION',

    tab: t('艙內配置', '舱内配置'),

    title: t(
      '整合式艙內空間',
      '集成式舱内空间',
    ),

    desc: t(
      '整合水冷空調、空氣循環及艙內功能配置，兼顧空間利用與使用舒適度。',
      '集成水冷空调、空气循环及舱内功能配置，兼顾空间利用与使用舒适度。',
    ),

    image: HUMAN_SOFT_IMAGES.interior,

    alt: t('氧艙內部配置', '氧舱内部配置'),
  },
];

const CONTROL_ICONS = [
  PowerIcon,
  SunIcon,
  ShieldCheckIcon,
  Cog6ToothIcon,
  WifiIcon,
];

// ==================================================
// PRODUCT FEATURES COMPONENT
// ==================================================

function ProductFeatures() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeControlIndex, setActiveControlIndex] = useState(0);

  const feature = FEATURES[activeIndex];

  const isMachine = feature.id === 'machine';

  const isSeat = feature.id === 'ERGONOMIC COMFORT';

  const isControl = feature.id === 'SMART CONTROL';

  return (
    <section id="product-design" className="scroll-mt-36">

      {/* SECTION TITLE */}

      <div className="mb-8 text-center">

        <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-green-700">
          PRODUCT DESIGN
        </p>

        <h2 className="text-3xl font-semibold text-[#0C3028] md:text-4xl">
          {HUMAN_SOFT_CONTENT.design.title}
        </h2>

      </div>

      {/* FEATURE TABS */}

      <div
        className="
          mb-8 flex flex-wrap justify-center
          gap-x-5 gap-y-3
          border-b border-[#E1E8E3]
          sm:gap-x-7
        "
      >
        {FEATURES.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={activeIndex === index}
            onClick={() => setActiveIndex(index)}
            className={`
              border-b-2 px-1 pb-3
              text-sm font-medium
              transition-colors sm:text-base

              ${
                activeIndex === index
                  ? 'border-[#0C3028] text-[#0C3028]'
                  : 'border-transparent text-gray-500 hover:text-[#0C3028]'
              }
            `}
          >
            {item.tab}
          </button>
        ))}
      </div>

      {/* FEATURE DISPLAY */}

      <div
        className="
          grid grid-cols-1 items-center
          gap-8 lg:grid-cols-2 lg:gap-12
        "
      >

        {/* PRODUCT IMAGE */}

        <div key={feature.id}>

          {isMachine ? (

            <ProductCarousel
              images={HUMAN_SOFT_IMAGES.machineViews}
              title={feature.title}
              labels={[
                t('正面', '正面'),
                t('斜角', '斜角'),
                t('側面', '侧面'),
              ]}
              className="aspect-square"
              sizes="(max-width: 1023px) 100vw, 50vw"
            />

          ) : isSeat ? (

            <ProductCarousel
              images={HUMAN_SOFT_IMAGES.seatAngles}
              title={feature.title}
              labels={[
                '坐姿',
                '半躺',
                '深躺',
              ]}
              className="aspect-square"
              sizes="(max-width: 1023px) 100vw, 50vw"
            />

          ) : (

            <div
              className={`
                relative w-full
                overflow-hidden rounded-2xl
                border border-gray-100 bg-white
                ${isControl ? 'aspect-[4/3]' : 'aspect-square'}
              `}
            >
              <Image
                src={feature.image}
                alt={feature.alt}
                fill
                quality={90}
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-contain"
              />
            </div>

          )}

        </div>

        {/* FEATURE DESCRIPTION */}

        <div>

          <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-green-700">
            {feature.eyebrow}
          </p>

          <h3 className="text-2xl font-semibold leading-tight text-[#0C3028] md:text-3xl">
            {feature.title}
          </h3>

          <p className="mt-4 text-base leading-7 text-gray-600">
            {feature.desc}
          </p>

          {/* SMART CONTROL FUNCTIONS */}

          {isControl && (
            <div className="mt-6">

              {/* FUNCTION SELECTOR */}

              <div
                role="group"
                aria-label={t('智慧控制功能', '智能控制功能')}
                className="grid grid-cols-2 gap-3"
              >

                {HUMAN_SOFT_CONTROLS.map((item, index) => {
                  const Icon = CONTROL_ICONS[index];
                  const isActive = activeControlIndex === index;

                  return (
                    <button
                      key={item.title}
                      type="button"
                      aria-pressed={isActive}
                      aria-controls="smart-control-description"
                      onClick={() => setActiveControlIndex(index)}
                      className={`
                        flex items-center gap-3
                        rounded-xl border px-4 py-4
                        text-left transition-colors duration-200

                        focus-visible:outline
                        focus-visible:outline-2
                        focus-visible:outline-offset-2
                        focus-visible:outline-[#557D6C]

                        ${index === HUMAN_SOFT_CONTROLS.length - 1
                          ? 'col-span-2'
                          : ''
                        }

                        ${isActive
                          ? 'border-[#557D6C] bg-[#E8F1EB]'
                          : 'border-[#E1E8E3] bg-white hover:border-[#A5BBAE] hover:bg-[#F7F9F7]'
                        }
                      `}
                    >

                      <Icon
                        aria-hidden="true"
                        className={`
                          h-5 w-5 shrink-0
                          ${isActive
                            ? 'text-[#0C3028]'
                            : 'text-[#557D6C]'
                          }
                        `}
                      />

                      <span
                        className={`
                          text-sm font-medium leading-6
                          ${isActive
                            ? 'text-[#0C3028]'
                            : 'text-gray-600'
                          }
                        `}
                      >
                        {item.title}
                      </span>

                    </button>
                  );
                })}

              </div>

              {/* ACTIVE FUNCTION DESCRIPTION */}

              <div
                id="smart-control-description"
                aria-live="polite"
                className="
                  mt-4 min-h-[144px]
                  rounded-xl
                  border border-[#E1E8E3]
                  bg-[#F7F9F7]
                  p-5
                "
              >

                <h4 className="text-base font-semibold text-[#0C3028]">
                  {HUMAN_SOFT_CONTROLS[activeControlIndex].title}
                </h4>

                <p className="mt-2 text-sm leading-7 text-gray-600">
                  {HUMAN_SOFT_CONTROLS[activeControlIndex].desc}
                </p>

              </div>

            </div>
          )}
          
        </div>

      </div>

    </section>
  );
}

// ==================================================
// USAGE & SAFETY COMPONENT
// ==================================================

export function UsageSection() {
  return (
    <section
      className="
        rounded-[24px] bg-[#F7F9F7]
        px-6 py-8
        md:px-10 md:py-10
      "
    >

      <h2 className="mb-6 text-2xl font-semibold text-[#0C3028] md:text-3xl">
        {HUMAN_SOFT_USAGE.title}
      </h2>

      {/* SAFETY ACCORDION */}

      <div className="divide-y divide-[#DFE7E1]">

        {HUMAN_SOFT_USAGE.items.map((item) => (
          <details
            key={item.title}
            className="group"
          >

            <summary
              className="
                flex cursor-pointer list-none
                items-center justify-between gap-4
                py-4 text-sm font-medium
                text-[#0C3028] md:text-base
                [&::-webkit-details-marker]:hidden
              "
            >

              {item.title}

              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="
                  shrink-0 transition-transform
                  group-open:rotate-180
                "
              >
                <path d="m6 9 6 6 6-6" />
              </svg>

            </summary>

            <p className="max-w-3xl pb-4 text-sm leading-7 text-gray-600">
              {item.desc}
            </p>

          </details>
        ))}

      </div>

      {/* IMPORTANT SAFETY NOTICE */}

      <div
        className="
          mt-6 rounded-xl
          border border-[#E0D7C3]
          bg-[#FBF9F4]
          p-5
        "
      >

        <h3 className="font-semibold text-[#6C5736]">
          {HUMAN_SOFT_USAGE.warning.title}
        </h3>

        <p className="mt-2 text-sm leading-7 text-[#665D4D]">
          {HUMAN_SOFT_USAGE.warning.desc}
        </p>

      </div>

      <p className="mt-5 text-sm leading-6 text-gray-500">
        {HUMAN_SOFT_USAGE.notice}
      </p>

    </section>
  );
}

// ==================================================
// MAIN CONTENT
// ==================================================

export default function MainContent({
  showIntroduction = true,
  showUsage = true,
}: {
  showIntroduction?: boolean;
  showUsage?: boolean;
} = {}) {

  const {
    hero,
    experience,
    safety,
    deployment,
  } = HUMAN_SOFT_CONTENT;

  return (
    <div className="space-y-16 font-sans md:space-y-20">

      {showIntroduction && (
        <>

      {/* ==========================================
          HERO
      ========================================== */}

      <section
        className="
          grid grid-cols-1 items-center gap-8
          lg:grid-cols-[0.9fr_1.1fr]
          lg:gap-12
        "
      >

        <div className="order-2 lg:order-1">

          <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-green-700">
            {hero.eyebrow}
          </p>

          <h2 className="text-3xl font-semibold leading-tight text-[#0C3028] md:text-5xl">
            {hero.titlePrimary}
            <br />
            {hero.titleSecondary}
          </h2>

          <p className="mt-5 text-base leading-8 text-gray-600">
            {hero.description}
          </p>

          <p className="mt-4 text-sm font-medium text-[#557D6C]">
            {t(
              '提供一拖一及一拖二配置',
              '提供一拖一及一拖二配置',
            )}
          </p>

          {/* METRICS */}

          <div
            className="
              mt-7 grid grid-cols-3
              divide-x divide-gray-200
              border-y border-gray-200
            "
          >

            {hero.metrics.map((metric) => (
              <div
                key={metric.label}
                className="px-2 py-5 text-center"
              >

                <p className="text-lg font-semibold text-[#0C3028] md:text-2xl">
                  {metric.value}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {metric.label}
                </p>

              </div>
            ))}

          </div>

        </div>

        {/* PRODUCT CAROUSEL */}

        <div className="order-1 lg:order-2">

          <ProductCarousel
            images={HUMAN_SOFT_IMAGES.gallery}
            title={HUMAN_SOFT_CONTENT.pageHeader.title}
            labels={HUMAN_SOFT_CONFIGURATIONS}
            className="aspect-[3/2]"
            sizes="(max-width: 767px) 100vw, 55vw"
            priority
          />

        </div>

      </section>

      {/* ==========================================
          EXPERIENCE
      ========================================== */}

      <section
        className="
          grid grid-cols-1 gap-7
          rounded-[24px] bg-[#F7F9F7]
          px-6 py-8
          md:px-10 md:py-10
          lg:grid-cols-12 lg:gap-10
        "
      >

        <div className="lg:col-span-5">

          <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-green-700">
            {experience.eyebrow}
          </p>

          <h3 className="text-2xl font-semibold leading-tight text-[#0C3028] md:text-3xl">
            {experience.titlePrimary}
            <br />
            {experience.titleSecondary}
          </h3>

        </div>

        <div className="lg:col-span-7">

          <p className="text-base leading-7 text-gray-600">
            {experience.description}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">

            {experience.features.map((item) => (
              <div
                key={item.title}
                className="border-t border-[#557D6C] pt-3"
              >

                <h4 className="font-semibold text-[#0C3028]">
                  {item.title}
                </h4>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {item.desc}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

        </>
      )}

      {/* ==========================================
          PRODUCT FEATURES
      ========================================== */}

      <ProductFeatures />

      {/* ==========================================
          CHAMBER INTERIOR FEATURES
      ========================================== */}

      <ChamberInterior />

      {/* ==========================================
          SAFETY DESIGN & DEPLOYMENT
      ========================================== */}

      <section
        className="
          grid grid-cols-1 gap-9
          border-y border-[#E1E8E3]
          py-9
          md:grid-cols-2 md:gap-12
        "
      >

        {/* SAFETY DESIGN */}

        <div>

          <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-green-700">
            {safety.eyebrow}
          </p>

          <h3 className="text-2xl font-semibold text-[#0C3028] md:text-3xl">
            {safety.title}
          </h3>

          <p className="mt-4 leading-7 text-gray-600">
            {safety.description}
          </p>

          <ul className="mt-5 space-y-3">

            {safety.items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3"
              >

                <span
                  aria-hidden="true"
                  className="
                    flex h-5 w-5 shrink-0
                    items-center justify-center
                    rounded-full bg-[#E5EFE8]
                    text-xs text-[#0C3028]
                  "
                >
                  ✓
                </span>

                <span className="text-sm text-gray-700">
                  {item}
                </span>

              </li>
            ))}

          </ul>

        </div>

        {/* DEPLOYMENT */}

        <div>

          <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-green-700">
            {deployment.eyebrow}
          </p>

          <h3 className="text-2xl font-semibold text-[#0C3028] md:text-3xl">
            {deployment.title}
          </h3>

          <p className="mt-4 leading-7 text-gray-600">
            {deployment.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">

            {deployment.venues.map((venue) => (
              <span
                key={venue}
                className="
                  rounded-full
                  border border-[#DDE6DF]
                  bg-[#F7F9F7]
                  px-4 py-2 text-sm
                  text-[#0C3028]
                "
              >
                {venue}
              </span>
            ))}

          </div>

        </div>

      </section>

      {/* ==========================================
          USAGE & SAFETY GUIDELINES
      ========================================== */}

      {showUsage && <UsageSection />}

    </div>
  );
}
