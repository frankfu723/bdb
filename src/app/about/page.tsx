import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { IS_CHINA, COMPANY_NAME } from '@/config/site';
import Certificates from '@/components/Certificates';

import {
  DocumentCheckIcon,
  ChatBubbleBottomCenterTextIcon,
  ClockIcon,
  ShieldCheckIcon,
  HandThumbUpIcon,
  LightBulbIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
} from '@heroicons/react/24/outline';

import {
  ABOUT_CONTENT,
  ABOUT_IMAGES,
  ABOUT_ADVANTAGES,
  ABOUT_BUSINESS_FOCUS,
  ABOUT_CERTIFICATES,
} from '@/data/regional/about';

// ==================================================
// SEO METADATA
// ==================================================

export const metadata: Metadata = ABOUT_CONTENT.metadata;

// ==================================================
// ICON MAPPING
// ==================================================

const ADVANTAGE_ICONS = {
  quality: DocumentCheckIcon,
  consultation: ChatBubbleBottomCenterTextIcon,
  support: ClockIcon,
  compliance: ShieldCheckIcon,
  service: HandThumbUpIcon,
  innovation: LightBulbIcon,
};

// ==================================================
// SHARED STYLES
// ==================================================

const CONTAINER =
  'mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12';

const SECTION_SPACING =
  'py-16 sm:py-20 lg:py-24';

// ==================================================
// EYEBROW
// ==================================================

function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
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
        {children}
      </p>

    </div>
  );
}

// ==================================================
// SECTION HEADING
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

      <Eyebrow>{eyebrow}</Eyebrow>

      <h2
        className="
          mt-5 text-[30px] font-semibold
          leading-[1.4] tracking-tight
          text-[#0C3028]
          sm:text-[36px] lg:text-[40px]
        "
      >
        {title}
      </h2>

      {description && (
        <p
          className="
            mt-5 text-base leading-[1.95]
            text-[#64736B] sm:text-[17px]
          "
        >
          {description}
        </p>
      )}

    </div>
  );
}

// ==================================================
// BREADCRUMB
// ==================================================

function Breadcrumb({
  className = '',
}: {
  className?: string;
}) {
  const { breadcrumb } = ABOUT_CONTENT;

  return (
    <nav
      aria-label={breadcrumb.ariaLabel}
      className={`
        flex flex-wrap items-center gap-3
        text-xs text-[#64736B]
        ${className}
      `}
    >

      <Link
        href="/"
        className="transition-colors hover:text-[#0C3028]"
      >
        {breadcrumb.home}
      </Link>

      <span aria-hidden="true">/</span>

      <span
        aria-current="page"
        className="font-medium text-[#0C3028]"
      >
        {breadcrumb.current}
      </span>

    </nav>
  );
}

// ==================================================
// HERO ACTIONS
// ==================================================

function HeroActions({
  className = '',
}: {
  className?: string;
}) {
  const { hero, contact } = ABOUT_CONTENT;

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>

      <Link
        href="#business-focus"
        className="
          group inline-flex items-center
          justify-center gap-6
          whitespace-nowrap rounded-sm
          bg-[#0C3028] px-6 py-3.5
          text-[15px] font-semibold text-white
          transition-colors duration-200
          hover:bg-[#245344]
        "
      >
        {hero.exploreButton}

        <ArrowRightIcon
          aria-hidden="true"
          className="
            h-[18px] w-[18px]
            transition-transform
            group-hover:translate-x-1
            motion-reduce:transition-none
          "
        />
      </Link>

      {contact?.href && (
        <Link
          href={contact.href}
          target={contact.external ? '_blank' : undefined}
          rel={
            contact.external
              ? 'noopener noreferrer'
              : undefined
          }
          className="
            group inline-flex items-center
            justify-center gap-5
            whitespace-nowrap rounded-sm
            border border-[#0C3028]
            px-6 py-3.5 text-[15px]
            font-medium text-[#0C3028]
            transition-colors duration-200
            hover:bg-[#DCE8E1]
          "
        >
          {hero.contactButton}

          <ArrowUpRightIcon
            aria-hidden="true"
            className="h-4 w-4"
          />
        </Link>
      )}

    </div>
  );
}

// ==================================================
// CHINA HERO
// ==================================================

function ChinaHero() {
  const { hero, brand } = ABOUT_CONTENT;

  return (
    <section
      className="
        border-b border-[#E1E8E3]
        bg-[#F1F5F2]
      "
    >

      <div
        className="
          mx-auto w-full max-w-[1440px]
          px-6 py-12
          sm:px-8 sm:py-16
          lg:px-12 lg:py-20
        "
      >

        {/* Breadcrumb */}

        <Breadcrumb className="mb-8 lg:mb-10" />

        <div
          className="
            grid items-center gap-8
            lg:grid-cols-[0.62fr_1fr]
            lg:gap-12
            xl:gap-14
          "
        >

          {/* ==========================================
              COMPANY INTRODUCTION
          ========================================== */}

          <div className="min-w-0">

            <Eyebrow>
              {hero.eyebrow}
            </Eyebrow>

            <h1
              className="
                mt-5 text-[40px] font-semibold
                leading-[1.25] tracking-tight
                text-[#0C3028]
                sm:text-[48px]
                xl:text-[56px]
              "
            >
              {hero.title}
            </h1>

            <p
              className="
                mt-5 text-[20px] font-medium
                leading-[1.65] tracking-tight
                text-[#557D6C]
                xl:text-[24px]
              "
            >
              {hero.subtitlePrimary}

              <br />

              {hero.subtitleSecondary}
            </p>

            <div
              className="
                mt-6 space-y-4
                text-[15px] leading-[1.9]
                text-[#64736B]
                xl:text-base
              "
            >
              {hero.paragraphs.map((paragraph, index) => (
                <p key={index}>
                  {paragraph}
                </p>
              ))}
            </div>

            <HeroActions className="mt-7" />

          </div>

          {/* ==========================================
              FACTORY IMAGE
          ========================================== */}

          <figure className="min-w-0 w-full">

            <div
              className="
                relative aspect-video w-full
                overflow-hidden rounded-sm
                bg-[#E1E8E3]
              "
            >

              <Image
                src={ABOUT_IMAGES.hero}
                alt="上海硕电电子科技有限公司厂房外观"
                fill
                priority
                quality={90}
                sizes="
                  (max-width: 1023px) 100vw,
                  (max-width: 1440px) 60vw,
                  800px
                "
                className="object-contain object-center"
              />

            </div>

            <figcaption
              className="
                mt-4 flex flex-wrap
                items-center justify-between
                gap-3 text-[11px] font-medium
                tracking-wide text-[#71867A]
              "
            >

              <span>
                {COMPANY_NAME}
              </span>

              {brand.established && (
                <span className="shrink-0">
                  {brand.established}
                </span>
              )}

            </figcaption>

          </figure>

        </div>

      </div>

    </section>
  );
}

// ==================================================
// TAIWAN HERO
// 台灣版維持原有設計
// ==================================================

function TaiwanHero() {
  const { hero, brand } = ABOUT_CONTENT;

  return (
    <section className="border-b border-[#E1E8E3] bg-[#F1F5F2]">

      <div className={`${CONTAINER} py-14 sm:py-20 lg:py-24`}>

        <Breadcrumb className="mb-10" />

        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">

          {/* Brand Introduction */}

          <div className="min-w-0">

            <Eyebrow>{hero.eyebrow}</Eyebrow>

            <h1
              className="
                mt-6 text-[40px] font-semibold
                leading-[1.3] tracking-tight
                text-[#0C3028]
                sm:text-[50px] lg:text-[58px]
              "
            >
              {hero.title}
            </h1>

            <p
              className="
                mt-5 text-xl font-medium
                leading-[1.7] tracking-tight
                text-[#557D6C]
                sm:text-[25px]
              "
            >
              {hero.subtitlePrimary}
              <br />
              {hero.subtitleSecondary}
            </p>

            <div
              className="
                mt-7 space-y-5 text-base
                leading-[1.95] text-[#64736B]
                sm:text-[17px]
              "
            >
              {hero.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <HeroActions className="mt-8" />

          </div>

          {/* Brand Image */}

          <div className="relative min-w-0">

            <div
              className="
                relative aspect-[5/4]
                overflow-hidden rounded-md
                border border-[#DCE5DF]
                bg-white sm:aspect-[4/3]
              "
            >

              <Image
                src={ABOUT_IMAGES.hero}
                alt={hero.imageAlt}
                fill
                priority
                quality={90}
                sizes="(max-width: 1023px) 100vw, 50vw"
                className={
                  ABOUT_IMAGES.heroCover
                    ? 'object-cover object-center'
                    : 'object-contain'
                }
              />

            </div>

            <div
              className="
                mt-4 flex flex-wrap items-center
                justify-between gap-3
              "
            >

              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#71867A]">
                {brand.name}
              </span>

              {brand.established && (
                <span className="text-xs font-medium tracking-wide text-[#71867A]">
                  {brand.established}
                </span>
              )}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

// ==================================================
// BUSINESS FOCUS
// ==================================================

function BusinessFocus() {
  const { business } = ABOUT_CONTENT;

  return (
    <section
      id="business-focus"
      className={`scroll-mt-24 bg-white ${SECTION_SPACING}`}
    >

      <div className={CONTAINER}>

        <SectionHeading
          eyebrow={business.eyebrow}
          title={business.title}
          description={business.description}
        />

        <div
          className="
            mt-10 grid grid-cols-1
            divide-y divide-[#E1E8E3]
            overflow-hidden rounded-md
            border border-[#E1E8E3]
            md:grid-cols-3 md:divide-x md:divide-y-0
            lg:mt-12
          "
        >

          {ABOUT_BUSINESS_FOCUS.map((item) => (
            <Link
              key={item.number}
              href={item.href}
              className="
                group flex min-w-0 flex-col
                bg-white p-6
                transition-colors duration-300
                hover:bg-[#F5F8F6]
                sm:p-8
              "
            >

              <div className="flex items-center justify-between gap-4">

                <span className="text-[13px] font-medium tabular-nums tracking-wide text-[#557D6C]">
                  / {item.number}
                </span>

                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="
                    h-5 w-5 text-[#557D6C]
                    transition-transform duration-200
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                    motion-reduce:transition-none
                  "
                />

              </div>

              <h3 className="mt-8 text-[24px] font-semibold tracking-tight text-[#0C3028]">
                {item.title}
              </h3>

              <p className="mt-2 text-[13px] font-medium text-[#74857A]">
                {item.en}
              </p>

              <p className="mt-5 flex-1 text-[15px] leading-[1.95] text-[#64736B]">
                {item.desc}
              </p>

              <div className="mt-7 border-t border-[#E1E8E3] pt-5">

                <span className="inline-flex items-center gap-3 text-sm font-semibold text-[#0C3028]">

                  {business.learnMore}

                  <ArrowRightIcon
                    aria-hidden="true"
                    className="h-4 w-4"
                  />

                </span>

              </div>

            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}

// ==================================================
// QUALITY & MANUFACTURING
// 精密制造，品质为本
// ==================================================

function QualitySection() {
  const { quality } = ABOUT_CONTENT;

  return (
    <section className={`bg-[#F1F5F2] ${SECTION_SPACING}`}>

      <div className={CONTAINER}>

        <div
          className={`
            grid items-center gap-8
            sm:gap-10 lg:gap-14
            ${
              IS_CHINA
                ? 'lg:grid-cols-[3fr_2fr]'
                : 'lg:grid-cols-2 lg:gap-16'
            }
          `}
        >

          {/* ==========================================
              MANUFACTURING IMAGE
          ========================================== */}

          <div
            className={`
              relative w-full overflow-hidden rounded-md
              ${
                IS_CHINA
                  ? 'aspect-[3/2]'
                  : 'aspect-[4/3] sm:aspect-[5/4]'
              }
              ${
                ABOUT_IMAGES.productImageMode
                  ? 'bg-white'
                  : 'bg-[#E1E8E3]'
              }
            `}
          >

            <Image
              src={ABOUT_IMAGES.partnership}
              alt={
                IS_CHINA
                  ? '精密制造设备与自动化生产车间'
                  : quality.imageAlt
              }
              fill
              quality={90}
              sizes={
                IS_CHINA
                  ? '(max-width: 1023px) 100vw, 60vw'
                  : '(max-width: 1023px) 100vw, 50vw'
              }
              className={
                IS_CHINA
                  ? 'object-contain object-center'
                  : ABOUT_IMAGES.productImageMode
                    ? 'object-contain p-6'
                    : 'object-cover object-center'
              }
            />

          </div>

          {/* ==========================================
              MANUFACTURING CONTENT
          ========================================== */}

          <div className="min-w-0 lg:py-8">

            <Eyebrow>{quality.eyebrow}</Eyebrow>

            <h2
              className={`
                mt-5 text-[30px] font-semibold
                leading-[1.4] tracking-tight
                text-[#0C3028]
                sm:text-[36px]
                ${IS_CHINA ? 'lg:text-[36px]' : 'lg:text-[40px]'}
              `}
            >
              {quality.title}
            </h2>

            <div
              className="
                mt-6 space-y-5 text-base
                leading-[1.95] text-[#64736B]
                sm:text-[17px]
              "
            >

              {quality.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

            </div>

            <div
              className="
                mt-8 grid grid-cols-1
                gap-4 border-t border-[#DCE5DF]
                pt-7 sm:grid-cols-2
              "
            >

              {quality.features.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >

                  <ShieldCheckIcon
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-[#557D6C]"
                  />

                  <span className="text-[15px] font-medium text-[#0C3028]">
                    {item}
                  </span>

                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

// ==================================================
// TECHNOLOGY & DEVELOPMENT
// ==================================================

function TechnologySection() {
  const { technology } = ABOUT_CONTENT;

  return (
    <section className={`bg-white ${SECTION_SPACING}`}>

      <div className={CONTAINER}>

        <div
          className={`
            grid items-center gap-8
            sm:gap-10 lg:gap-14
            ${
              IS_CHINA
                ? 'lg:grid-cols-[2fr_3fr]'
                : 'lg:grid-cols-2 lg:gap-16'
            }
          `}
        >

          {/* ==========================================
              TECHNOLOGY CONTENT
          ========================================== */}

          <div className="order-2 min-w-0 lg:order-1 lg:py-8">

            <Eyebrow>
              {technology.eyebrow}
            </Eyebrow>

            <h2
              className={`
                mt-5 text-[30px] font-semibold
                leading-[1.4] tracking-tight
                text-[#0C3028]
                sm:text-[36px]
                ${
                  IS_CHINA
                    ? 'lg:text-[36px]'
                    : 'lg:text-[40px]'
                }
              `}
            >
              {technology.title}
            </h2>

            <div
              className="
                mt-6 space-y-5 text-base
                leading-[1.95]
                text-[#64736B]
                sm:text-[17px]
              "
            >

              {technology.paragraphs.map((paragraph, index) => (
                <p key={index}>
                  {paragraph}
                </p>
              ))}

            </div>

            {/* Technology Tags */}

            <div className="mt-8 flex flex-wrap gap-2.5">

              {technology.tags.map((item) => (
                <span
                  key={item}
                  className="
                    rounded-sm
                    border border-[#DCE5DF]
                    bg-[#F5F8F6]
                    px-3.5 py-2
                    text-xs font-medium
                    text-[#557D6C]
                  "
                >
                  {item}
                </span>
              ))}

            </div>

          </div>

          {/* ==========================================
              TECHNOLOGY IMAGE
          ========================================== */}

          <div
            className={`
              relative order-1 w-full
              overflow-hidden rounded-md
              lg:order-2
              ${
                IS_CHINA
                  ? 'aspect-[3/2]'
                  : 'aspect-[4/3] sm:aspect-[5/4]'
              }
              ${
                ABOUT_IMAGES.productImageMode
                  ? 'bg-white'
                  : 'bg-[#F1F5F2]'
              }
            `}
          >

            <Image
              src={ABOUT_IMAGES.technology}
              alt={technology.imageAlt}
              fill
              quality={90}
              sizes={
                IS_CHINA
                  ? '(max-width: 1023px) 100vw, 60vw'
                  : '(max-width: 1023px) 100vw, 50vw'
              }
              className={
                IS_CHINA
                  ? 'object-contain object-center'
                  : ABOUT_IMAGES.productImageMode
                    ? 'object-contain p-6'
                    : 'object-cover object-center'
              }
            />

          </div>

        </div>

      </div>

    </section>
  );
}

// ==================================================
// COMPANY ADVANTAGES
// ==================================================

function AdvantagesSection() {
  const { advantages } = ABOUT_CONTENT;

  return (
    <section
      className={`
        border-y border-[#E1E8E3]
        bg-[#F5F7F5] ${SECTION_SPACING}
      `}
    >

      <div className={CONTAINER}>

        <SectionHeading
          eyebrow={advantages.eyebrow}
          title={advantages.title}
          description={advantages.description}
        />

        <div
          className="
            mt-10 grid grid-cols-1
            gap-5 sm:grid-cols-2
            lg:mt-12 lg:grid-cols-3 lg:gap-6
          "
        >

          {ABOUT_ADVANTAGES.map((item) => {
            const Icon = ADVANTAGE_ICONS[item.icon];

            return (
              <article
                key={item.number}
                className="
                  group flex h-full min-w-0
                  flex-col rounded-md
                  border border-[#DCE5DF]
                  bg-white p-6
                  transition-colors duration-300
                  hover:border-[#91B6A7]
                  sm:p-7 lg:p-8
                "
              >

                <div className="flex items-center justify-between gap-4">

                  <div
                    className="
                      flex h-14 w-14 shrink-0
                      items-center justify-center
                      rounded-md bg-[#F1F5F2]
                      text-[#557D6C]
                      transition-colors duration-300
                      group-hover:bg-[#E1EBE5]
                    "
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-7 w-7"
                    />
                  </div>

                  <span className="text-xs font-medium tabular-nums tracking-wider text-[#87978E]">
                    / {item.number}
                  </span>

                </div>

                <h3
                  className="
                    mt-7 text-[23px] font-semibold
                    tracking-tight text-[#0C3028]
                  "
                >
                  {item.title}
                </h3>

                <p className="mt-2 text-[13px] font-medium text-[#74857A]">
                  {item.en}
                </p>

                <div className="mt-5 h-px w-8 bg-[#91B6A7]" />

                <p
                  className="
                    mt-5 flex-1 text-[15px]
                    leading-[1.95] text-[#64736B]
                  "
                >
                  {item.desc}
                </p>

              </article>
            );
          })}

        </div>

      </div>

    </section>
  );
}

// ==================================================
// CORPORATE VISION
// ==================================================

function VisionSection() {
  const { vision, contact } = ABOUT_CONTENT;

  return (
    <section className="relative overflow-hidden bg-[#0C3028] text-white">

      {ABOUT_IMAGES.vision && (
        <Image
          src={ABOUT_IMAGES.vision}
          alt=""
          fill
          quality={90}
          sizes="100vw"
          className="object-cover object-center opacity-20"
        />
      )}

      <div
        aria-hidden="true"
        className="
          absolute inset-0 bg-gradient-to-r
          from-[#0C3028]
          via-[#0C3028]/85
          to-[#0C3028]/30
        "
      />

      <div className={`${CONTAINER} relative py-16 sm:py-20 lg:py-24`}>

        <div className="max-w-3xl">

          <Eyebrow light>{vision.eyebrow}</Eyebrow>

          <h2
            className="
              mt-6 text-[32px] font-semibold
              leading-[1.45] tracking-tight
              text-white
              sm:text-[40px] lg:text-[48px]
            "
          >
            {vision.titlePrimary}

            <span className="mt-1 block text-[#C5D8D0]">
              {vision.titleSecondary}
            </span>

          </h2>

          <p
            className="
              mt-7 max-w-2xl
              text-base leading-[1.95]
              text-[#C5D8D0]
              sm:text-[17px]
            "
          >
            {vision.description}
          </p>

          {contact?.href && (
            <div className="mt-10 flex flex-wrap gap-3">

              <Link
                href={contact.href}
                target={contact.external ? '_blank' : undefined}
                rel={
                  contact.external
                    ? 'noopener noreferrer'
                    : undefined
                }
                className="
                  group inline-flex items-center
                  justify-center gap-6
                  rounded-sm border border-white
                  bg-white px-6 py-3.5
                  text-[15px] font-semibold
                  text-[#0C3028]
                  transition-colors duration-300
                  hover:bg-transparent hover:text-white
                "
              >

                {vision.contactButton}

                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="
                    h-4 w-4
                    transition-transform duration-300
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                    motion-reduce:transition-none
                  "
                />

              </Link>

            </div>
          )}

        </div>

      </div>

    </section>
  );
}

// ==================================================
// ABOUT PAGE
// ==================================================

export default function AboutPage() {
  return (
    <div className="w-full overflow-hidden bg-white font-sans text-[#33443D]">

      {/* 01. HERO */}

      {IS_CHINA ? <ChinaHero /> : <TaiwanHero />}

      {/* 02. BUSINESS FOCUS */}

      <BusinessFocus />

      {/* 03. QUALITY & MANUFACTURING */}

      <QualitySection />

      {/* 04. TECHNOLOGY & DEVELOPMENT */}

      <TechnologySection />

      {/* 05. COMPANY ADVANTAGES */}

      <AdvantagesSection />

      {/* 06. CORPORATE VISION */}

      <VisionSection />

      {/* 07. CERTIFICATES */}

      {ABOUT_CERTIFICATES.length > 0 && (
        <section className="bg-white">
          <Certificates certs={ABOUT_CERTIFICATES} />
        </section>
      )}

    </div>
  );
}