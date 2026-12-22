
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import FeaturedVideos from '@/components/FeaturedVideos';

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  Squares2X2Icon,
  BuildingOffice2Icon,
  WrenchScrewdriverIcon,
  PlayIcon,
} from '@heroicons/react/24/outline';

import ContactSection from '@/components/ContactSection';
import ProductCarousel from '@/components/ProductCarousel';

// ==================================================
// SEO METADATA
// ==================================================

export const metadata: Metadata = {
  title: 'BDB International 寶的寶｜寵物晶片與氧艙設備',
  description:
    '寶的寶 BDB International 提供 RFID 寵物識別晶片、溫感晶片注射器、手持式讀卡機、寵物高壓氧艙及人用微壓氧艙，整合動物識別、專業照護與健康管理設備。',
};

// ==================================================
// PRODUCT DATA
// ==================================================

const CHIP_PRODUCTS = [
  {
    number: '01',
    title: '一般晶片注射器',
    en: 'RFID Microchip Syringe',
    images: [
      '/images/products/pet/standard.png',
      '/images/products/pet/standard_close.png',
      '/images/products/pet/package_back.png',
    ],
    desc: '透過 RFID 技術建立動物專屬識別資訊，適用於寵物登記與個體管理。',
    label: 'RFID 身分識別',
  },
  {
    number: '02',
    title: '溫感晶片注射器',
    en: 'Temperature Sensing Microchip',
    images: [
      '/images/products/pet/temperature.png',
      '/images/products/pet/temperature_close.png',
      '/images/products/pet/package_back.png',
    ],
    desc: '整合身分識別與溫度感測功能，搭配相容讀卡設備取得晶片溫度資訊。',
    label: 'RFID ＋ 溫度感測',
  },
  {
    number: '03',
    title: '手持式讀卡機',
    en: 'Handheld RFID Reader',
    images: [
      '/images/products/pet/reader.png',
      '/images/products/pet/reader_package_front.png',
      '/images/products/pet/reader_package_back.png',
    ],
    desc: '提供識別碼與溫度讀取、單獨溫度讀取兩種功能規格，支援 USB 充電及資料傳輸。',
    label: '識別與資料讀取',
  },
];

const OXY_PRODUCTS = [
  {
    number: '01',
    title: '寵物高壓氧艙',
    en: 'Pet Hyperbaric Oxygen Chamber',
    image: '/images/products/pet/main.jpg',
    desc: '為動物醫療與專業照護場域提供高壓氧艙設備，結合設備控制與使用管理需求。',
    category: '動物醫療與專業照護',
    href: '/products/oxy-series/pet',
  },
  {
    number: '02',
    title: '人用微壓氧艙',
    en: 'Mild Hyperbaric Oxygen Chamber',
    image: '/images/products/human/soft/cover_with_machine.jpg',
    desc: '以溫和加壓、舒適體驗及便利操作為核心，適用於健康管理與多元服務空間。',
    category: '健康管理與運動恢復',
    href: '/products/oxy-series/human/soft',
  },
];

const TECHNICAL_SUMMARY = [
  {
    label: '識別技術',
    value: 'RFID',
    en: 'Identification Technology',
  },
  {
    label: '晶片類型',
    value: '一般識別／溫度感測',
    en: 'Microchip Options',
  },
  {
    label: '注射器標準包裝',
    value: '20 支／盒',
    en: 'Standard Packaging',
  },
];

const BDB_STRENGTHS = [
  {
    number: '01',
    Icon: Squares2X2Icon,
    title: '多元產品配置',
    en: 'Product Solutions',
    desc: '整合 RFID 晶片、讀取設備及氧艙產品，依不同應用需求提供合適的設備選擇。',
  },
  {
    number: '02',
    Icon: BuildingOffice2Icon,
    title: '實際場域應用',
    en: 'Industry Applications',
    desc: '結合動物識別、動物照護與健康管理需求，持續推動產品在不同場域的應用。',
  },
  {
    number: '03',
    Icon: WrenchScrewdriverIcon,
    title: '技術與售後支援',
    en: 'Technical Support',
    desc: '提供產品資訊、操作指引及相關技術協助，支援客戶導入與後續使用。',
  },
];

const FEATURED_VIDEOS = [
  {
    number: '01',
    title: '毛孩術後恢復快慢差在哪？',
    description:
      '從氧氣支持、術後修復環境與恢復黃金期的角度，了解毛孩術後照護可以關注哪些重點。',
    category: '寵物術後照護',
    en: 'Postoperative Care',
    href: '/resources/videos#pet-videos',
  },
  {
    number: '02',
    title: '狗狗皮膚病，一直好不了？',
    description:
      '以科普角度說明氧氣、循環與皮膚修復環境之間的關係，協助飼主建立正確照護觀念。',
    category: '寵物皮膚照護',
    en: 'Veterinary Skin Care',
    href: '/resources/videos#pet-videos',
  },
  {
    number: '03',
    title: '運動補蛋白質很正常，但你補過氧氣嗎？',
    description:
      '用健身族熟悉的補充觀念切入，說明氧氣在運動恢復與身體保養中的角色。',
    category: '運動恢復',
    en: 'Sports Recovery',
    href: '/resources/videos#human-videos',
  },
];

// ==================================================
// SHARED STYLES
// ==================================================

const CONTAINER =
  'mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12';

const SECTION_SPACING =
  'py-16 sm:py-20 lg:py-24';

// ==================================================
// SHARED COMPONENTS
// ==================================================

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-3xl">

      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="h-px w-7 shrink-0 bg-[#557D6C]"
        />

        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#557D6C] sm:text-xs">
          {eyebrow}
        </p>
      </div>

      <h2
        className="
          mt-5 break-keep
          text-[30px] font-semibold
          leading-[1.35] tracking-tight
          text-[#0C3028]
          sm:text-[36px]
          lg:text-[40px]
        "
      >
        {title}
      </h2>

      {description && (
        <p
          className="
            mt-5 max-w-2xl
            text-base leading-[1.9]
            text-[#64736B]
            sm:text-[17px]
          "
        >
          {description}
        </p>
      )}

    </div>
  );
}

function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="
        group inline-flex items-center
        gap-4 whitespace-nowrap
        border-b border-[#0C3028]
        pb-2.5
        text-[15px] font-semibold
        text-[#0C3028]
        transition-colors duration-200
        hover:border-[#557D6C]
        hover:text-[#557D6C]
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-4
      "
    >
      {children}

      <ArrowRightIcon
        aria-hidden="true"
        className="
          h-[18px] w-[18px]
          transition-transform duration-200
          group-hover:translate-x-1
          motion-reduce:transition-none
        "
      />
    </Link>
  );
}

// ==================================================
// HERO TECHNOLOGY GRAPHIC
// ==================================================

function TechnologyGraphic() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none relative
        mx-auto aspect-square
        w-full max-w-[440px]
      "
    >
      {/* Background Glow */}

      <div
        className="
          absolute inset-[12%] rounded-full
          bg-[#91B6A7]/10 blur-[85px]
        "
      />

      <svg
        viewBox="0 0 440 440"
        className="relative h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>

          <linearGradient
            id="hero-ring-gradient"
            x1="0"
            y1="0"
            x2="440"
            y2="440"
            gradientUnits="userSpaceOnUse"
          >
            <stop
              offset="0%"
              stopColor="#C5D8D0"
              stopOpacity="0.7"
            />

            <stop
              offset="100%"
              stopColor="#91B6A7"
              stopOpacity="0.1"
            />
          </linearGradient>

          <radialGradient id="hero-center-glow">
            <stop
              offset="0%"
              stopColor="#91B6A7"
              stopOpacity="0.16"
            />

            <stop
              offset="100%"
              stopColor="#91B6A7"
              stopOpacity="0"
            />
          </radialGradient>

        </defs>

        {/* Central Glow */}

        <circle
          cx="220"
          cy="220"
          r="185"
          fill="url(#hero-center-glow)"
        />

        {/* Concentric Rings */}

        {[65, 96, 132, 168, 203].map((radius, index) => (
          <circle
            key={radius}
            cx="220"
            cy="220"
            r={radius}
            stroke="url(#hero-ring-gradient)"
            strokeWidth={index === 0 ? 1.1 : 0.7}
            strokeDasharray={index === 3 ? '3 7' : undefined}
            opacity={0.85 - index * 0.12}
          />
        ))}

        {/* Radial Connections */}

        {Array.from({ length: 12 }).map((_, index) => {
          const angle = (index * Math.PI) / 6;

          const x1 = 220 + 96 * Math.cos(angle);
          const y1 = 220 + 96 * Math.sin(angle);

          const x2 = 220 + 203 * Math.cos(angle);
          const y2 = 220 + 203 * Math.sin(angle);

          return (
            <g key={index}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#91B6A7"
                strokeWidth="0.6"
                opacity="0.22"
              />

              <circle
                cx={x2}
                cy={y2}
                r={index % 3 === 0 ? 3 : 1.8}
                fill="#C5D8D0"
                opacity={index % 3 === 0 ? 0.8 : 0.35}
              />
            </g>
          );
        })}

        {/* Signal Nodes */}

        <circle
          cx="220"
          cy="52"
          r="4"
          fill="#C5D8D0"
          opacity="0.9"
        />

        <circle
          cx="388"
          cy="220"
          r="4"
          fill="#91B6A7"
          opacity="0.9"
        />

        <circle
          cx="220"
          cy="388"
          r="4"
          fill="#C5D8D0"
          opacity="0.7"
        />

        <circle
          cx="52"
          cy="220"
          r="4"
          fill="#91B6A7"
          opacity="0.8"
        />

        {/* Abstract RFID Circuit */}

        <rect
          x="178"
          y="178"
          width="84"
          height="84"
          rx="5"
          fill="#163F34"
          stroke="#C5D8D0"
          strokeWidth="1.2"
        />

        <rect
          x="188"
          y="188"
          width="64"
          height="64"
          rx="2"
          stroke="#91B6A7"
          strokeWidth="0.7"
          opacity="0.55"
        />

        {[190, 205, 220, 235, 250].map((position) => (
          <g
            key={position}
            stroke="#C5D8D0"
            strokeWidth="1.2"
            opacity="0.8"
          >
            <path d={`M${position} 167 V178`} />
            <path d={`M${position} 262 V273`} />
            <path d={`M167 ${position} H178`} />
            <path d={`M262 ${position} H273`} />
          </g>
        ))}

        {/* Center Typography */}

        <text
          x="220"
          y="218"
          fill="#FFFFFF"
          textAnchor="middle"
          fontSize="22"
          fontWeight="600"
          letterSpacing="2"
          fontFamily="Arial, sans-serif"
        >
          BDB
        </text>

        <text
          x="220"
          y="235"
          fill="#91B6A7"
          textAnchor="middle"
          fontSize="6.5"
          letterSpacing="2"
          fontFamily="Arial, sans-serif"
        >
          TECHNOLOGY
        </text>

        {/* Graphic Labels */}

        <text
          x="220"
          y="35"
          fill="#91B6A7"
          textAnchor="middle"
          fontSize="8"
          letterSpacing="2"
          fontFamily="Arial, sans-serif"
          opacity="0.8"
        >
          IDENTIFICATION
        </text>

        <text
          x="220"
          y="420"
          fill="#91B6A7"
          textAnchor="middle"
          fontSize="8"
          letterSpacing="2"
          fontFamily="Arial, sans-serif"
          opacity="0.8"
        >
          CONNECTED TECHNOLOGY
        </text>
      </svg>
    </div>
  );
}

// ==================================================
// HOMEPAGE
// ==================================================

export default function HomePage() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans text-[#33443D]">

      {/* ==================================================
          01. HERO — BRAND STATEMENT
      ================================================== */}

      <section className="relative overflow-hidden bg-[#0C3028] text-white">

        {/* Subtle Technical Grid */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0
            opacity-[0.035]
          "
          style={{
            backgroundImage:
              'linear-gradient(#FFFFFF 1px, transparent 1px), linear-gradient(90deg, #FFFFFF 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        {/* Ambient Background */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-[250px] -top-[250px]
            h-[700px] w-[700px]
            rounded-full bg-[#91B6A7]/5
            blur-[100px]
          "
        />

        <div
          className={`
            ${CONTAINER}
            relative pt-16 pb-8
            sm:pt-20 sm:pb-10
            lg:pt-24 lg:pb-10
          `}
        >

          <div
            className="
              grid items-center
              gap-10
              lg:min-h-[460px]
              lg:grid-cols-[1.3fr_1fr]
              lg:gap-12
            "
          >

            {/* Hero Content */}

            <div className="relative z-10">

              <div className="flex items-center gap-4">

                <span
                  aria-hidden="true"
                  className="h-px w-8 shrink-0 bg-[#91B6A7]"
                />

                <p
                  className="
                    text-[11px] font-semibold
                    uppercase tracking-[0.25em]
                    text-[#91B6A7]
                    sm:text-xs
                  "
                >
                  BDB International
                </p>

              </div>

              <h1
                className="
                  mt-8 break-keep
                  text-[36px] font-semibold
                  leading-[1.3]
                  tracking-[-0.035em]
                  text-white
                  sm:text-[48px]
                  lg:text-[clamp(48px,4.2vw,64px)]
                "
              >
                <span className="block">
                  精準識別科技
                </span>

                <span className="mt-1 block text-[#C5D8D0]">
                  專業氧艙設備
                </span>
              </h1>

              <p
                className="
                  mt-6
                  text-[11px] font-medium
                  uppercase tracking-[0.15em]
                  text-[#91B6A7]
                  sm:text-[13px]
                "
              >
                RFID Technology &amp; Oxygen Systems
              </p>

              <p
                className="
                  mt-7 max-w-[540px]
                  text-base leading-[1.95]
                  text-[#C5D8D0]
                  sm:text-[18px]
                "
              >
                專注於 RFID 動物身分識別與氧艙設備，
                整合產品技術、應用需求與專業服務，
                為合作夥伴提供多元設備選擇。
              </p>

              {/* Hero Buttons */}

              <div className="mt-9 flex flex-wrap gap-3 sm:gap-4">

                <Link
                  href="#chip-products"
                  className="
                    group inline-flex items-center
                    justify-center gap-6
                    whitespace-nowrap rounded-sm
                    border border-white bg-white
                    px-6 py-3.5
                    text-[15px] font-semibold
                    text-[#0C3028]
                    transition-colors duration-300
                    hover:bg-[#DCE8E1]
                    hover:border-[#DCE8E1]
                    sm:px-7 sm:py-4
                  "
                >
                  探索產品系列

                  <ArrowRightIcon
                    aria-hidden="true"
                    className="
                      h-[18px] w-[18px]
                      transition-transform duration-200
                      group-hover:translate-x-1
                      motion-reduce:transition-none
                    "
                  />
                </Link>

                <Link
                  href="#contact"
                  className="
                    group inline-flex items-center
                    justify-center gap-6
                    whitespace-nowrap rounded-sm
                    border border-white/35
                    px-6 py-3.5
                    text-[15px] font-medium
                    text-white
                    transition-colors duration-300
                    hover:border-white
                    hover:bg-white/5
                    sm:px-7 sm:py-4
                  "
                >
                  合作諮詢

                  <ArrowUpRightIcon
                    aria-hidden="true"
                    className="
                      h-4 w-4
                      transition-transform duration-200
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5
                      motion-reduce:transition-none
                    "
                  />
                </Link>

              </div>
            </div>

            {/* Hero Technology Graphic */}

            <div className="hidden lg:block">
              <TechnologyGraphic />
            </div>

          </div>

          {/* Hero Bottom Information */}

          <div
            className="
              mt-14 grid grid-cols-1 gap-5
              border-t border-white/15 pt-6
              sm:grid-cols-3 sm:gap-6
              lg:mt-16
            "
          >
            {[
              {
                en: 'IDENTIFICATION',
                zh: '動物身分識別',
              },
              {
                en: 'VETERINARY SOLUTIONS',
                zh: '動物醫療與專業照護',
              },
              {
                en: 'OXYGEN SYSTEMS',
                zh: '氧艙設備與健康管理',
              },
            ].map((item, index) => (
              <div
                key={item.en}
                className={`
                  flex items-start gap-4
                  ${index > 0
                    ? 'sm:border-l sm:border-white/15 sm:pl-6'
                    : ''
                  }
                `}
              >
                <span className="pt-1 text-[11px] font-medium tabular-nums text-[#91B6A7]">
                  0{index + 1}
                </span>

                <div>
                  <p className="text-[11px] font-medium tracking-[0.13em] text-[#91B6A7]">
                    {item.en}
                  </p>

                  <p className="mt-2 text-[15px] font-medium text-white">
                    {item.zh}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ==================================================
          02. RFID PRODUCTS — PRIMARY SHOWCASE
      ================================================== */}

      <section
        id="chip-products"
        className={`scroll-mt-24 bg-white ${SECTION_SPACING}`}
      >
        <div className={CONTAINER}>

          {/* Section Heading */}

          <div
            className="
              flex flex-col justify-between gap-6
              md:flex-row md:items-end
            "
          >
            <SectionHeading
              eyebrow="01 / RFID Identification"
              title="寵物晶片與讀取設備"
              description="整合 RFID 身分識別、溫度感測與手持式讀取設備，提供完整的動物識別產品系列。"
            />

            <div className="shrink-0">
              <TextLink href="/products/chip-series/pet">
                查看完整產品系列
              </TextLink>
            </div>
          </div>

          {/* RFID Product Grid */}

          <div
            className="
              mt-10 grid grid-cols-1
              items-stretch gap-8
              md:grid-cols-3
              md:gap-6
              lg:mt-12 lg:gap-8
            "
          >
            {CHIP_PRODUCTS.map((product) => (
              <article
                key={product.number}
                className="
                  flex min-w-0 flex-col
                  overflow-hidden rounded-md
                  border border-[#E1E8E3]
                  bg-white
                  transition-colors duration-300
                  hover:border-[#91B6A7]
                "
              >

                {/* Product Carousel */}

                <div className="min-w-0 bg-white">
                  <ProductCarousel
                    images={product.images}
                    title={product.title}
                  />
                </div>

                {/* Product Information */}

                <Link
                  href="/products/chip-series/pet"
                  className="
                    group flex flex-1 flex-col
                    border-t border-[#E8EDE9]
                    px-5 pb-6 pt-5
                    sm:px-6 sm:pb-7
                  "
                >

                  {/* Product Category */}

                  <div className="flex items-center justify-between gap-3">

                    <div className="flex min-w-0 items-center gap-2.5">

                      <span
                        aria-hidden="true"
                        className="
                          h-1.5 w-1.5 shrink-0
                          rounded-full bg-[#557D6C]
                        "
                      />

                      <span className="text-xs font-medium text-[#557D6C]">
                        {product.label}
                      </span>

                    </div>

                    <span className="shrink-0 text-xs font-medium tabular-nums text-[#87978E]">
                      / {product.number}
                    </span>

                  </div>

                  <h3
                    className="
                      mt-4 break-keep
                      text-[23px] font-semibold
                      leading-[1.4] tracking-tight
                      text-[#0C3028]
                      lg:text-[25px]
                    "
                  >
                    {product.title}
                  </h3>

                  <p
                    className="
                      mt-2 min-h-[40px]
                      text-[13px] leading-5
                      text-[#74857A]
                    "
                  >
                    {product.en}
                  </p>

                  <p
                    className="
                      mt-3 flex-1
                      text-[15px] leading-[1.9]
                      text-[#64736B]
                    "
                  >
                    {product.desc}
                  </p>

                  {/* Product Link */}

                  <div
                    className="
                      mt-6 flex items-center
                      justify-between gap-4
                      border-t border-[#E8EDE9]
                      pt-4
                    "
                  >
                    <span className="text-sm font-semibold text-[#0C3028]">
                      了解產品
                    </span>

                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className="
                        h-[18px] w-[18px]
                        text-[#0C3028]
                        transition-transform duration-200
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                        motion-reduce:transition-none
                      "
                    />

                  </div>

                </Link>
              </article>
            ))}
          </div>

          {/* Technical Summary */}

          <div
            className="
              mt-10 overflow-hidden
              rounded-md bg-[#F1F5F2]
              lg:mt-12
            "
          >
            <div
              className="
                grid grid-cols-1
                divide-y divide-[#DCE5DF]
                md:grid-cols-3
                md:divide-x md:divide-y-0
              "
            >
              {TECHNICAL_SUMMARY.map((item) => (
                <div
                  key={item.label}
                  className="
                    px-6 py-6
                    sm:px-8
                    lg:py-8
                  "
                >
                  <p
                    className="
                      text-[11px] font-medium
                      uppercase tracking-[0.1em]
                      text-[#71867A]
                    "
                  >
                    {item.en}
                  </p>

                  <p className="mt-2 text-sm text-[#64736B]">
                    {item.label}
                  </p>

                  <p
                    className="
                      mt-3 break-keep
                      text-xl font-semibold
                      tracking-tight text-[#0C3028]
                      lg:text-2xl
                    "
                  >
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ==================================================
          03. OXYGEN CHAMBER SYSTEMS
      ================================================== */}

      <section
        id="oxy-products"
        className={`
          scroll-mt-24 bg-[#F1F5F2]
          ${SECTION_SPACING}
        `}
      >
        <div className={CONTAINER}>

          <SectionHeading
            eyebrow="02 / Oxygen Systems"
            title="專業氧艙設備"
            description="針對動物照護與人體健康管理需求，提供專業氧艙設備與不同場域的產品選擇。"
          />

          {/* Oxygen Product Grid */}

          <div
            className="
              mt-10 grid grid-cols-1
              gap-8
              md:grid-cols-2 md:gap-6
              lg:mt-12 lg:gap-8
            "
          >
            {OXY_PRODUCTS.map((product) => (
              <Link
                key={product.title}
                href={product.href}
                className="
                  group flex h-full flex-col
                  overflow-hidden rounded-md
                  border border-[#DCE5DF]
                  bg-white
                  transition-colors duration-300
                  hover:border-[#91B6A7]
                "
              >

                {/* Product Image */}

                <div
                  className="
                    relative aspect-[5/4]
                    w-full overflow-hidden
                    bg-white
                    sm:aspect-[16/11]
                  "
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    quality={90}
                    className="
                      object-contain
                      p-5 sm:p-7
                      transition-transform duration-500
                      group-hover:scale-[1.025]
                      motion-reduce:transform-none
                      motion-reduce:transition-none
                    "
                    sizes="
                      (max-width: 767px) 100vw,
                      (max-width: 1280px) 50vw,
                      600px
                    "
                  />

                  {/* Product Number */}

                  <span
                    className="
                      absolute left-5 top-5
                      text-[11px] font-medium
                      tracking-[0.15em]
                      text-[#87978E]
                      sm:left-7 sm:top-7
                    "
                  >
                    OXY / {product.number}
                  </span>

                </div>

                {/* Product Description */}

                <div
                  className="
                    flex flex-1 flex-col
                    border-t border-[#E8EDE9]
                    px-6 pb-7 pt-6
                    sm:px-8 sm:pb-8
                  "
                >

                  <p className="text-xs font-medium text-[#557D6C]">
                    {product.category}
                  </p>

                  <h3
                    className="
                      mt-3 break-keep
                      text-[27px] font-semibold
                      leading-snug tracking-tight
                      text-[#0C3028]
                      sm:text-[30px]
                    "
                  >
                    {product.title}
                  </h3>

                  <p className="mt-2 text-[13px] leading-relaxed text-[#74857A]">
                    {product.en}
                  </p>

                  <p
                    className="
                      mt-5 flex-1
                      text-[15px] leading-[1.95]
                      text-[#64736B]
                      sm:text-base
                    "
                  >
                    {product.desc}
                  </p>

                  <div
                    className="
                      mt-7 flex items-center
                      justify-between gap-4
                      border-t border-[#E8EDE9]
                      pt-5
                    "
                  >
                    <span className="text-[15px] font-semibold text-[#0C3028]">
                      探索產品與設備規格
                    </span>

                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className="
                        h-5 w-5 shrink-0
                        text-[#0C3028]
                        transition-transform duration-200
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                        motion-reduce:transition-none
                      "
                    />
                  </div>

                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* ==================================================
          04. WHY BDB
      ================================================== */}

      <section className={`bg-white ${SECTION_SPACING}`}>
        <div className={CONTAINER}>

          <div
            className="
              grid grid-cols-1 gap-10
              lg:grid-cols-[0.85fr_1.5fr]
              lg:gap-16
            "
          >

            {/* Left Brand Statement */}

            <div>
              <SectionHeading
                eyebrow="03 / Why BDB"
                title="專業產品，可靠合作"
                description="從產品選擇、場域應用到技術支援，協助合作夥伴導入合適的設備與解決方案。"
              />

              <div className="mt-8">
                <TextLink href="/about">
                  了解寶的寶
                </TextLink>
              </div>
            </div>

            {/* Right Strengths List */}

            <div className="border-t border-[#DCE5DF]">
              {BDB_STRENGTHS.map((item) => (
                <article
                  key={item.number}
                  className="
                    grid grid-cols-[48px_1fr]
                    items-start gap-4
                    border-b border-[#DCE5DF]
                    py-6
                    sm:grid-cols-[64px_1fr_28px]
                    sm:gap-6 sm:py-8
                  "
                >

                  {/* Feature Icon */}

                  <div
                    className="
                      flex h-12 w-12 items-center
                      justify-center rounded-md
                      bg-[#F1F5F2]
                      sm:h-14 sm:w-14
                    "
                  >
                    <item.Icon
                      aria-hidden="true"
                      className="h-6 w-6 text-[#557D6C]"
                    />
                  </div>

                  {/* Feature Content */}

                  <div className="min-w-0">

                    <h3
                      className="
                        break-keep
                        text-xl font-semibold
                        tracking-tight text-[#0C3028]
                        sm:text-[23px]
                      "
                    >
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-xs font-medium text-[#74857A]">
                      {item.en}
                    </p>

                    <p className="mt-3 text-[15px] leading-[1.9] text-[#64736B]">
                      {item.desc}
                    </p>

                  </div>

                  <span
                    className="
                      hidden pt-1
                      text-xs font-medium tabular-nums
                      text-[#87978E]
                      sm:block
                    "
                  >
                    {item.number}
                  </span>

                </article>
              ))}
            </div>
          </div>

        </div>
      </section>

      
      {/* ==================================================
          05. FEATURED VIDEOS
      ================================================== */}

      <FeaturedVideos />


      {/* ==================================================
          06. CONTACT SECTION
      ================================================== */}

      <section
        id="contact"
        className="scroll-mt-24 bg-white"
      >
        <ContactSection />
      </section>

    </main>
  );
}
