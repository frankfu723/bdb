import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { IS_CHINA } from '@/config/site';

import FeaturedVideos from '@/components/FeaturedVideos';
import ContactSection from '@/components/ContactSection';
import ProductCarousel from '@/components/ProductCarousel';
import TaiwanHomePage from '@/components/home/TaiwanHomePage';

import {
  HOME_CONTENT,
  HOME_HERO_IMAGE,
  CHIP_PRODUCTS,
  OXY_PRODUCTS,
  TECHNICAL_SUMMARY,
  HOME_STRENGTHS,
} from '@/data/regional/home';

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  Squares2X2Icon,
  BuildingOffice2Icon,
  WrenchScrewdriverIcon,
  TagIcon,
} from '@heroicons/react/24/outline';

// ==================================================
// SEO METADATA
// ==================================================

export const metadata: Metadata = HOME_CONTENT.metadata;

// ==================================================
// COMPANY STRENGTH ICONS
// ==================================================

const STRENGTH_ICONS = {
  products: Squares2X2Icon,
  applications: BuildingOffice2Icon,
  support: WrenchScrewdriverIcon,
};

const STRENGTHS = HOME_STRENGTHS.map((item) => ({
  ...item,
  Icon: STRENGTH_ICONS[item.icon],
}));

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

      <h2 className="mt-5 break-keep text-[30px] font-semibold leading-[1.35] tracking-tight text-[#0C3028] sm:text-[36px] lg:text-[40px]">
        {title}
      </h2>

      {description && (
        <p className="mt-5 max-w-2xl text-base leading-[1.9] text-[#64736B] sm:text-[17px]">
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
        group inline-flex items-center gap-4
        whitespace-nowrap border-b border-[#0C3028]
        pb-2.5 text-[15px] font-semibold
        text-[#0C3028]
        transition-colors duration-200
        hover:border-[#557D6C] hover:text-[#557D6C]
        focus-visible:outline focus-visible:outline-2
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
// TAIWAN HERO TECHNOLOGY GRAPHIC
// ==================================================

function TechnologyGraphic() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative mx-auto aspect-square w-full max-w-[440px]"
    >

      <div className="absolute inset-[12%] rounded-full bg-[#91B6A7]/10 blur-[85px]" />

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

        <circle
          cx="220"
          cy="220"
          r="185"
          fill="url(#hero-center-glow)"
        />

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
          {HOME_CONTENT.brand.short}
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
// TAIWAN HERO BANNER
// ORIGINAL BDB DESIGN
// ==================================================

function TaiwanHeroBanner() {
  return (
    <section className="relative overflow-hidden bg-[#0C3028] text-white">

      {/* GRID BACKGROUND */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(#FFFFFF 1px, transparent 1px), linear-gradient(90deg, #FFFFFF 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[250px] -top-[250px] h-[700px] w-[700px] rounded-full bg-[#91B6A7]/5 blur-[100px]"
      />

      <div
        className={`
          ${CONTAINER}
          relative pb-8 pt-16
          sm:pb-10 sm:pt-20
          lg:pb-10 lg:pt-24
        `}
      >

        <div className="grid items-center gap-10 lg:min-h-[460px] lg:grid-cols-[1.3fr_1fr] lg:gap-12">

          {/* HERO CONTENT */}

          <div className="relative z-10">

            <div className="flex items-center gap-4">

              <span
                aria-hidden="true"
                className="h-px w-8 shrink-0 bg-[#91B6A7]"
              />

              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#91B6A7] sm:text-xs">
                {HOME_CONTENT.brand.name}
              </p>

            </div>

            <h1 className="mt-8 break-keep text-[36px] font-semibold leading-[1.3] tracking-[-0.035em] text-white sm:text-[48px] lg:text-[clamp(48px,4.2vw,64px)]">

              <span className="block">
                {HOME_CONTENT.hero.titlePrimary}
              </span>

              <span className="mt-1 block text-[#C5D8D0]">
                {HOME_CONTENT.hero.titleSecondary}
              </span>

            </h1>

            <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.15em] text-[#91B6A7] sm:text-[13px]">
              RFID Technology &amp; Oxygen Systems
            </p>

            <p className="mt-7 max-w-[540px] text-base leading-[1.95] text-[#C5D8D0] sm:text-[18px]">
              {HOME_CONTENT.hero.description}
            </p>

            <div className="mt-9 flex flex-wrap gap-3 sm:gap-4">

              <Link
                href="#chip-products"
                className="group inline-flex items-center justify-center gap-6 whitespace-nowrap rounded-sm border border-white bg-white px-6 py-3.5 text-[15px] font-semibold text-[#0C3028] transition-colors duration-300 hover:border-[#DCE8E1] hover:bg-[#DCE8E1] sm:px-7 sm:py-4"
              >
                {HOME_CONTENT.hero.exploreButton}

                <ArrowRightIcon
                  aria-hidden="true"
                  className="h-[18px] w-[18px] transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                />

              </Link>

              <Link
                href="#contact"
                className="group inline-flex items-center justify-center gap-6 whitespace-nowrap rounded-sm border border-white/35 px-6 py-3.5 text-[15px] font-medium text-white transition-colors duration-300 hover:border-white hover:bg-white/5 sm:px-7 sm:py-4"
              >
                {HOME_CONTENT.hero.contactButton}

                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                />

              </Link>

            </div>

          </div>

          {/* ORIGINAL TECHNOLOGY GRAPHIC */}

          <div className="hidden lg:block">
            <TechnologyGraphic />
          </div>

        </div>

        {/* ORIGINAL HERO BOTTOM INFORMATION */}

        <div className="mt-14 grid grid-cols-1 gap-5 border-t border-white/15 pt-6 sm:grid-cols-3 sm:gap-6 lg:mt-16">

          {HOME_CONTENT.hero.features.map((item, index) => (

            <div
              key={item.en}
              className={`
                flex items-start gap-4
                ${
                  index > 0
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
  );
}

// ==================================================
// CHINA HERO BANNER
// FULL-WIDTH CORPORATE PHOTOGRAPHY
// ==================================================

function ChinaHeroBanner() {
  if (!HOME_HERO_IMAGE) return null;

  return (
    <section aria-labelledby="china-hero-title">

      {/* ==========================================
          MAIN HERO
      ========================================== */}

      <div
        className="
          relative isolate flex flex-col
          overflow-hidden
          bg-[#0C3028] text-white
          lg:min-h-[580px] lg:justify-center
          xl:min-h-[620px]
        "
      >

        {/* ==========================================
            HERO CONTENT
        ========================================== */}

        <div
          className={`
            ${CONTAINER}
            relative z-10
            py-14 sm:py-16
            lg:py-20
          `}
        >

          <div className="max-w-[620px] lg:max-w-[48%]">

            {/* COMPANY NAME */}

            <div className="flex items-center gap-4">

              <span
                aria-hidden="true"
                className="h-px w-8 shrink-0 bg-[#91B6A7]"
              />

              <p
                className="
                  text-[16px] font-semibold
                  leading-relaxed tracking-[0.04em]
                  text-[#E2EDE7]
                  sm:text-[18px] lg:text-[20px]
                "
              >
                {HOME_CONTENT.brand.name}
              </p>

            </div>

            {/* HERO TITLE */}

            <h1
              id="china-hero-title"
              className="
                mt-7 font-semibold
                leading-[1.25] tracking-[-0.035em]
                text-white sm:break-keep
              "
            >

              <span className="block text-[clamp(27px,6.5vw,40px)] sm:text-[46px] lg:text-[clamp(40px,4vw,60px)]">
                {HOME_CONTENT.hero.titlePrimary}
              </span>

              <span className="mt-3 block text-[24px] text-[#C5D8D0] sm:text-[34px] lg:text-[clamp(28px,2.8vw,42px)]">
                {HOME_CONTENT.hero.titleSecondary}
              </span>

            </h1>

            {/* ENGLISH SUBTITLE */}

            <p
              className="
                mt-6 text-[11px]
                font-medium uppercase
                tracking-[0.18em]
                text-[#91B6A7]
                sm:text-[13px]
              "
            >
              RFID Technology &amp; Oxygen Systems
            </p>

            {/* DESCRIPTION */}

            <p
              className="
                mt-7 max-w-[520px]
                text-[15px] leading-[1.95]
                text-[#D0DFD8]
                sm:text-[17px]
              "
            >
              {HOME_CONTENT.hero.description}
            </p>

            {/* CTA BUTTONS */}

            <div className="mt-9 flex flex-wrap gap-3 sm:gap-4">

              <Link
                href="#chip-products"
                className="
                  group inline-flex
                  items-center justify-center
                  gap-6 whitespace-nowrap
                  rounded-sm
                  border border-white
                  bg-white
                  px-6 py-3.5
                  text-[15px] font-semibold
                  text-[#0C3028]
                  transition-colors duration-300
                  hover:border-[#DCE8E1]
                  hover:bg-[#DCE8E1]
                  sm:px-7 sm:py-4
                "
              >
                {HOME_CONTENT.hero.exploreButton}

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
                  group inline-flex
                  items-center justify-center
                  gap-6 whitespace-nowrap
                  rounded-sm
                  border border-white/40
                  bg-transparent
                  px-6 py-3.5
                  text-[15px] font-medium text-white
                  transition-colors duration-300
                  hover:border-white
                  hover:bg-white/10
                  sm:px-7 sm:py-4
                "
              >
                {HOME_CONTENT.hero.contactButton}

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

        </div>

        {/* ==========================================
            HERO PHOTOGRAPHY

            Mobile: photograph below text
            Desktop: full-width background
        ========================================== */}

        <div
          className="
            relative z-0
            aspect-[5/4] w-full
            overflow-hidden
            sm:aspect-video
            lg:absolute lg:inset-0
            lg:aspect-auto
          "
        >

          <Image
            src={HOME_HERO_IMAGE.src}
            alt={HOME_HERO_IMAGE.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-right"
          />

          {/* MOBILE GRADIENT */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute inset-0
              bg-gradient-to-b
              from-[#0C3028]/30
              via-transparent
              to-transparent
              lg:hidden
            "
          />

          {/* DESKTOP GRADIENT */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute inset-0
              hidden
              bg-gradient-to-r
              from-[#0C3028]/95
              via-[#0C3028]/35
              to-transparent
              lg:block
            "
          />

        </div>

      </div>

      {/* ==========================================
          CORE BUSINESS STRIP
      ========================================== */}

      <div
        className="
          border-b border-[#DCE5DF]
          bg-[#F2F6F3]
        "
      >

        <div
          className={`
            ${CONTAINER}
            grid grid-cols-1
            py-2
            sm:grid-cols-3 sm:py-6
            lg:py-8
          `}
        >

          {HOME_CONTENT.hero.features.map((item, index) => (

            <div
              key={item.en}
              className={`
                flex flex-col justify-center
                border-b border-[#DCE5DF]
                py-5 last:border-b-0
                sm:border-b-0
                sm:px-6 sm:py-1
                lg:px-8
                ${
                  index > 0
                    ? 'sm:border-l'
                    : 'sm:pl-0 lg:pl-0'
                }
              `}
            >

              <p
                className="
                  text-[10px] font-semibold
                  uppercase tracking-[0.15em]
                  text-[#557D6C]
                  sm:text-[11px]
                "
              >
                {item.en}
              </p>

              <p
                className="
                  mt-2 text-[15px] font-semibold
                  tracking-wide text-[#0C3028]
                  sm:text-base
                "
              >
                {item.zh}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

// ==================================================
// HOMEPAGE
// ==================================================

export default function HomePage() {
  if (!IS_CHINA) {
    return <TaiwanHomePage />;
  }

  return (
    <main className="w-full overflow-hidden bg-white font-sans text-[#33443D]">

      {/* ==========================================
          01. REGIONAL HERO BANNER
      ========================================== */}

      {HOME_HERO_IMAGE ? (
        <ChinaHeroBanner />
      ) : (
        <TaiwanHeroBanner />
      )}

      {/* ==========================================
          02. RFID PRODUCTS
      ========================================== */}

      <section
        id="chip-products"
        className={`scroll-mt-24 bg-white ${SECTION_SPACING}`}
      >

        <div className={CONTAINER}>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <SectionHeading
              eyebrow="01 / RFID Identification"
              title={HOME_CONTENT.chipSection.title}
              description={HOME_CONTENT.chipSection.description}
            />

            <div className="shrink-0">

              <TextLink href="/products/chip-series/pet">
                {HOME_CONTENT.chipSection.viewAll}
              </TextLink>

            </div>

          </div>

          {/* RFID PRODUCT CARDS */}

          <div
            className={`mt-10 grid grid-cols-1 items-stretch gap-8 md:gap-6 lg:mt-12 lg:gap-8 ${
              IS_CHINA
                ? 'md:grid-cols-2'
                : 'md:grid-cols-3'
            }`}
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

                {/* PRODUCT IMAGE CAROUSEL */}

                <div className="min-w-0 bg-white">

                  {product.images.length > 0 ? (
                    <ProductCarousel
                      images={product.images}
                      title={product.title}
                      className={
                        IS_CHINA
                          ? 'aspect-square lg:aspect-[4/3]'
                          : 'aspect-square'
                      }
                      sizes={
                        IS_CHINA
                          ? '(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 580px'
                          : '(max-width: 767px) 100vw, (max-width: 1279px) 33vw, 380px'
                      }
                    />
                  ) : (
                    <div className={`
                      flex w-full flex-col items-center justify-center
                      gap-3 rounded-2xl border border-gray-100
                      bg-[#F5F8F6] text-[#557D6C]
                      ${
                        IS_CHINA
                          ? 'aspect-square lg:aspect-[4/3]'
                          : 'aspect-square'
                      }
                    `}>
                      <TagIcon
                        aria-hidden="true"
                        className="h-12 w-12"
                      />
                      <span className="text-sm">
                        产品图片待更新
                      </span>
                    </div>
                  )}

                  {IS_CHINA && product.images.length <= 1 && (
                    <div
                      aria-hidden="true"
                      className="mt-3 h-6"
                    />
                  )}

                </div>

                {/* PRODUCT INFORMATION */}

                <Link
                  href={product.href}
                  className="
                    group flex flex-1 flex-col
                    border-t border-[#E8EDE9]
                    px-5 pb-6 pt-5
                    sm:px-6 sm:pb-7
                  "
                >

                  <div className="flex items-center gap-3">

                    <div className="flex min-w-0 items-center gap-2.5">

                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#557D6C]"
                      />

                      <span className="text-xs font-medium text-[#557D6C]">
                        {product.label}
                      </span>

                    </div>


                  </div>

                  <h3 className="mt-4 break-keep text-[23px] font-semibold leading-[1.4] tracking-tight text-[#0C3028] lg:text-[25px]">
                    {product.title}
                  </h3>

                  <p className="mt-2 min-h-[40px] text-[13px] leading-5 text-[#74857A]">
                    {product.en}
                  </p>

                  <p className="mt-3 flex-1 text-[15px] leading-[1.9] text-[#64736B]">
                    {product.desc}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#E8EDE9] pt-4">

                    <span className="text-sm font-semibold text-[#0C3028]">
                      {HOME_CONTENT.chipSection.learnMore}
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

          {/* TECHNICAL SUMMARY */}

          <div className="mt-10 overflow-hidden rounded-md bg-[#F1F5F2] lg:mt-12">

            <div className="grid grid-cols-1 divide-y divide-[#DCE5DF] md:grid-cols-3 md:divide-x md:divide-y-0">

              {TECHNICAL_SUMMARY.map((item) => (

                <div
                  key={item.label}
                  className="px-6 py-6 sm:px-8 lg:py-8"
                >

                  <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#71867A]">
                    {item.en}
                  </p>

                  <p className="mt-2 text-sm text-[#64736B]">
                    {item.label}
                  </p>

                  <p className="mt-3 break-keep text-xl font-semibold tracking-tight text-[#0C3028] lg:text-2xl">
                    {item.value}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* ==========================================
          03. OXYGEN SYSTEMS
      ========================================== */}

      <section
        id="oxy-products"
        className={`scroll-mt-24 bg-[#F1F5F2] ${SECTION_SPACING}`}
      >

        <div className={CONTAINER}>

          <SectionHeading
            eyebrow="02 / Oxygen Systems"
            title={HOME_CONTENT.oxySection.title}
            description={HOME_CONTENT.oxySection.description}
          />

          <div className={`mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-6 lg:mt-12 lg:gap-8 ${
              IS_CHINA ? 'lg:grid-cols-3' : ''
            }`}>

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

                {/* PRODUCT IMAGE */}

                <div className={`
                  relative aspect-square w-full
                  overflow-hidden bg-white
                  ${IS_CHINA ? '' : 'md:aspect-[4/3]'}
                `}>

                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    quality={90}
                    className="
                      object-contain p-2
                      transition-transform duration-500
                      group-hover:scale-[1.025]
                      sm:p-3
                      motion-reduce:transform-none
                      motion-reduce:transition-none
                    "
                    sizes={
                      IS_CHINA
                        ? '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 400px'
                        : '(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 580px'
                    }
                  />

                </div>

                {/* PRODUCT INFORMATION */}

                <div className="flex flex-1 flex-col border-t border-[#E8EDE9] px-6 pb-7 pt-6 sm:px-8 sm:pb-8">

                  <div className="flex items-center">

                    <p className="text-xs font-medium text-[#557D6C]">
                      {product.category}
                    </p>


                  </div>

                  <h3 className="mt-3 break-keep text-[27px] font-semibold leading-snug tracking-tight text-[#0C3028] sm:text-[30px]">
                    {product.title}
                  </h3>

                  <p className="mt-2 text-[13px] leading-relaxed text-[#74857A]">
                    {product.en}
                  </p>

                  <p className="mt-5 flex-1 text-[15px] leading-[1.95] text-[#64736B] sm:text-base">
                    {product.desc}
                  </p>

                  <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#E8EDE9] pt-5">

                    <span className="text-[15px] font-semibold text-[#0C3028]">
                      {HOME_CONTENT.oxySection.learnMore}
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

      {/* ==========================================
          04. COMPANY STRENGTHS
      ========================================== */}

      <section className={`bg-white ${SECTION_SPACING}`}>

        <div className={CONTAINER}>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.5fr] lg:gap-16">

            {/* SECTION INTRODUCTION */}

            <div>

              <SectionHeading
                eyebrow={HOME_CONTENT.aboutSection.eyebrow}
                title={HOME_CONTENT.aboutSection.title}
                description={HOME_CONTENT.aboutSection.description}
              />

              <div className="mt-8">

                <TextLink href="/about">
                  {HOME_CONTENT.aboutSection.learnMore}
                </TextLink>

              </div>

            </div>

            {/* COMPANY STRENGTHS */}

            <div className="border-t border-[#DCE5DF]">

              {STRENGTHS.map((item) => (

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

                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#F1F5F2] sm:h-14 sm:w-14">

                    <item.Icon
                      aria-hidden="true"
                      className="h-6 w-6 text-[#557D6C]"
                    />

                  </div>

                  <div className="min-w-0">

                    <h3 className="break-keep text-xl font-semibold tracking-tight text-[#0C3028] sm:text-[23px]">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-xs font-medium text-[#74857A]">
                      {item.en}
                    </p>

                    <p className="mt-3 text-[15px] leading-[1.9] text-[#64736B]">
                      {item.desc}
                    </p>

                  </div>

                  <span className="hidden pt-1 text-xs font-medium tabular-nums text-[#87978E] sm:block">
                    {item.number}
                  </span>

                </article>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* ==========================================
          05. FEATURED VIDEOS
      ========================================== */}

      {HOME_CONTENT.showFeaturedVideos && (
        <FeaturedVideos />
      )}

      {/* ==========================================
          06. CONTACT SECTION
      ========================================== */}

      <section
        id="contact"
        className="scroll-mt-24 bg-white"
      >
        <ContactSection />
      </section>

    </main>
  );
}