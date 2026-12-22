
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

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

// ==================================================
// SEO METADATA
// ==================================================

export const metadata: Metadata = {
  title: '關於寶的寶｜BDB International',
  description:
    '寶的寶 BDB International 專注於 RFID 識別技術與專業氧艙設備，提供寵物晶片、溫感晶片、讀取設備及氧艙產品，結合品質管理、產業應用與在地技術服務。',
};

// ==================================================
// CERTIFICATES
// ==================================================

const certs = [
  {
    src: '/images/certs/coc.jpg',
    alt: '產品認證文件 COC',
  },
  {
    src: '/images/certs/cqc.jpg',
    alt: '產品認證文件 CQC',
  },
  {
    src: '/images/certs/fda.png',
    alt: '產品相關 FDA 文件',
  },
];

// ==================================================
// COMPANY ADVANTAGES
// ==================================================

const ADVANTAGES = [
  {
    number: '01',
    Icon: DocumentCheckIcon,
    title: '嚴謹把關',
    en: 'Quality Management',
    desc: '重視產品選擇、規格確認與品質管理，從供應端到產品交付，建立一致的品質要求。',
  },
  {
    number: '02',
    Icon: ChatBubbleBottomCenterTextIcon,
    title: '專業諮詢',
    en: 'Professional Consultation',
    desc: '依據客戶的產業特性與實際使用需求，提供產品資訊、設備選擇及相關技術諮詢。',
  },
  {
    number: '03',
    Icon: ClockIcon,
    title: '在地支援',
    en: 'Local Support',
    desc: '透過在地服務團隊與原廠技術資源，協助客戶處理設備導入、操作及使用問題。',
  },
  {
    number: '04',
    Icon: ShieldCheckIcon,
    title: '品質與規範',
    en: 'Quality & Compliance',
    desc: '重視產品品質、安全性與適用規範，依不同產品類型提供相關規格與認證資訊。',
  },
  {
    number: '05',
    Icon: HandThumbUpIcon,
    title: '售後服務',
    en: 'After-Sales Service',
    desc: '從產品交付、操作指引到後續維護，持續提供客戶所需的服務與技術協助。',
  },
  {
    number: '06',
    Icon: LightBulbIcon,
    title: '持續創新',
    en: 'Continuous Innovation',
    desc: '持續關注 RFID 識別、感測技術及氧艙設備的發展，拓展產品應用與合作機會。',
  },
];

// ==================================================
// BUSINESS FOCUS
// ==================================================

const BUSINESS_FOCUS = [
  {
    number: '01',
    title: 'RFID 識別技術',
    en: 'RFID Technology',
    desc: '涵蓋動物身分識別、溫度感測及相關晶片讀取設備。',
    href: '/products/chip-series/pet',
  },
  {
    number: '02',
    title: '動物專業照護',
    en: 'Veterinary Solutions',
    desc: '提供寵物高壓氧艙設備，支援動物醫療及專業照護場域。',
    href: '/products/oxy-series/pet',
  },
  {
    number: '03',
    title: '人體健康管理',
    en: 'Human Wellness',
    desc: '提供人用微壓氧艙設備，滿足健康管理及多元場域需求。',
    href: '/products/oxy-series/human/soft',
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

function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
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
        <p className="mt-5 text-base leading-[1.95] text-[#64736B] sm:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}

// ==================================================
// ABOUT PAGE
// ==================================================

export default function AboutPage() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans text-[#33443D]">

      {/* ==================================================
          01. PAGE HERO — ABOUT BDB
      ================================================== */}

      <section className="border-b border-[#E1E8E3] bg-[#F1F5F2]">

        <div className={`${CONTAINER} py-14 sm:py-20 lg:py-24`}>

          {/* Breadcrumb */}

          <nav
            aria-label="目前頁面位置"
            className="mb-10 flex flex-wrap items-center gap-3 text-xs text-[#64736B]"
          >
            <Link
              href="/"
              className="transition-colors hover:text-[#0C3028]"
            >
              首頁
            </Link>

            <span aria-hidden="true">/</span>

            <span
              aria-current="page"
              className="font-medium text-[#0C3028]"
            >
              關於寶的寶
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">

            {/* Brand Introduction */}

            <div className="min-w-0">

              <Eyebrow>About BDB International</Eyebrow>

              <h1
                className="
                  mt-6 text-[40px] font-semibold
                  leading-[1.3] tracking-tight
                  text-[#0C3028]
                  sm:text-[50px] lg:text-[58px]
                "
              >
                關於寶的寶
              </h1>

              <p
                className="
                  mt-5 text-xl font-medium
                  leading-[1.7] tracking-tight
                  text-[#557D6C]
                  sm:text-[25px]
                "
              >
                以科技為基礎，<br />
                以專業服務連結更多可能。
              </p>

              <div className="mt-7 space-y-5 text-base leading-[1.95] text-[#64736B] sm:text-[17px]">

                <p>
                  寶的寶有限公司（BDB International）成立於 2025 年，
                  專注於 RFID 識別技術與專業氧艙設備，
                  提供動物識別、感測技術及健康管理相關產品。
                </p>

                <p>
                  我們結合供應鏈資源、產品技術與在地服務，
                  持續拓展不同產業的應用，
                  為客戶與合作夥伴提供合適的產品及技術支援。
                </p>

              </div>

              <div className="mt-8 flex flex-wrap gap-3">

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
                  探索我們的業務

                  <ArrowRightIcon
                    aria-hidden="true"
                    className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </Link>

                <Link
                  href="https://lin.ee/99Ad6LH"
                  target="_blank"
                  rel="noopener noreferrer"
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
                  合作諮詢

                  <ArrowUpRightIcon
                    aria-hidden="true"
                    className="h-4 w-4"
                  />
                </Link>

              </div>

            </div>

            {/* Brand Image */}

            <div className="relative min-w-0">

              <div
                className="
                  relative aspect-[5/4]
                  overflow-hidden rounded-md
                  border border-[#DCE5DF]
                  bg-white
                  sm:aspect-[4/3]
                "
              >
                <Image
                  src="/images/about/seed.png"
                  alt="寶的寶企業發展與品牌理念"
                  fill
                  priority
                  quality={90}
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#71867A]">
                  BDB International
                </span>

                <span className="text-xs font-medium tracking-wide text-[#71867A]">
                  Established in 2025
                </span>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ==================================================
          02. BUSINESS FOCUS
      ================================================== */}

      <section
        id="business-focus"
        className={`scroll-mt-24 bg-white ${SECTION_SPACING}`}
      >
        <div className={CONTAINER}>

          <SectionHeading
            eyebrow="01 / Our Business"
            title="我們的核心業務"
            description="以識別科技與氧艙設備為核心，連結不同產業的產品需求與專業應用。"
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

            {BUSINESS_FOCUS.map((item) => (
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
                    了解產品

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

      {/* ==================================================
          03. QUALITY & PARTNERSHIP
      ================================================== */}

      <section className={`bg-[#F1F5F2] ${SECTION_SPACING}`}>
        <div className={CONTAINER}>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

            {/* Image */}

            <div
              className="
                relative aspect-[4/3]
                overflow-hidden rounded-md
                bg-[#E1E8E3]
                sm:aspect-[5/4]
              "
            >
              <Image
                src="/images/about/cooperation.png"
                alt="企業合作與品質管理"
                fill
                quality={90}
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* Content */}

            <div className="min-w-0 lg:py-8">

              <Eyebrow>02 / Quality & Partnership</Eyebrow>

              <h2
                className="
                  mt-5 text-[30px] font-semibold
                  leading-[1.4] tracking-tight
                  text-[#0C3028]
                  sm:text-[36px] lg:text-[40px]
                "
              >
                嚴謹踏實，專業為本
              </h2>

              <div className="mt-6 space-y-5 text-base leading-[1.95] text-[#64736B] sm:text-[17px]">

                <p>
                  品質是建立長期合作關係的基礎。
                  寶的寶重視產品規格、供應鏈管理及實際應用需求，
                  並與原廠及合作夥伴保持密切的技術交流。
                </p>

                <p>
                  從產品選擇、設備導入到後續維護，
                  我們致力於建立清楚且可靠的服務流程，
                  協助客戶選擇適合自身需求的產品。
                </p>

              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#DCE5DF] pt-7 sm:grid-cols-2">

                {[
                  '產品品質管理',
                  '原廠技術合作',
                  '專業應用諮詢',
                  '在地服務支援',
                ].map((item) => (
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

      {/* ==================================================
          04. TECHNOLOGY & DEVELOPMENT
      ================================================== */}

      <section className={`bg-white ${SECTION_SPACING}`}>
        <div className={CONTAINER}>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

            {/* Content */}

            <div className="order-2 min-w-0 lg:order-1 lg:py-8">

              <Eyebrow>03 / Technology & Development</Eyebrow>

              <h2
                className="
                  mt-5 text-[30px] font-semibold
                  leading-[1.4] tracking-tight
                  text-[#0C3028]
                  sm:text-[36px] lg:text-[40px]
                "
              >
                持續創新，拓展科技應用
              </h2>

              <div className="mt-6 space-y-5 text-base leading-[1.95] text-[#64736B] sm:text-[17px]">

                <p>
                  隨著 RFID 識別、感測技術與智慧設備不斷發展，
                  寶的寶持續關注新興技術及不同產業的應用需求，
                  推動產品與服務的多元發展。
                </p>

                <p>
                  從動物身分識別、溫度資訊讀取，
                  到專業氧艙與設備管理，
                  我們透過技術合作與資源整合，
                  探索更多具實際應用價值的產品。
                </p>

                <p>
                  以長期發展為目標，
                  持續提升產品配置、服務能力與合作價值。
                </p>

              </div>

              <div className="mt-8 flex flex-wrap gap-2.5">

                {[
                  'RFID Technology',
                  'Temperature Sensing',
                  'Oxygen Systems',
                  'Device Management',
                ].map((item) => (
                  <span
                    key={item}
                    className="
                      rounded-sm border border-[#DCE5DF]
                      bg-[#F5F8F6] px-3.5 py-2
                      text-xs font-medium text-[#557D6C]
                    "
                  >
                    {item}
                  </span>
                ))}

              </div>

            </div>

            {/* Image */}

            <div
              className="
                relative order-1 aspect-[4/3]
                overflow-hidden rounded-md
                bg-[#F1F5F2]
                sm:aspect-[5/4]
                lg:order-2
              "
            >
              <Image
                src="/images/about/research.png"
                alt="科技發展與產品技術應用"
                fill
                quality={90}
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

          </div>

        </div>
      </section>

      {/* ==================================================
          05. WHY BDB — COMPANY ADVANTAGES
      ================================================== */}

      <section className={`border-y border-[#E1E8E3] bg-[#F5F7F5] ${SECTION_SPACING}`}>
        <div className={CONTAINER}>

          <SectionHeading
            eyebrow="04 / Why BDB"
            title="寶的寶的核心優勢"
            description="從產品品質、專業諮詢到售後服務，以務實的態度建立長期且可靠的合作關係。"
          />

          {/* Advantages Grid */}

          <div
            className="
              mt-10 grid grid-cols-1
              gap-5 sm:grid-cols-2
              lg:mt-12 lg:grid-cols-3 lg:gap-6
            "
          >

            {ADVANTAGES.map((item) => (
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

                {/* Icon & Index */}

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
                    <item.Icon
                      aria-hidden="true"
                      className="h-7 w-7"
                    />
                  </div>

                  <span className="text-xs font-medium tabular-nums tracking-wider text-[#87978E]">
                    / {item.number}
                  </span>

                </div>

                {/* Title */}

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

                {/* Description */}

                <p
                  className="
                    mt-5 flex-1 text-[15px]
                    leading-[1.95] text-[#64736B]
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
          06. CORPORATE VISION
      ================================================== */}

      <section className="relative overflow-hidden bg-[#0C3028] text-white">

        {/* Background Image */}

        <Image
          src="/images/about/skyline.png"
          alt=""
          fill
          quality={90}
          sizes="100vw"
          className="object-cover object-center opacity-20"
        />

        {/* Overlay */}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C3028] via-[#0C3028]/85 to-[#0C3028]/30"
        />

        <div
          className={`
            ${CONTAINER}
            relative py-16 sm:py-20 lg:py-24
          `}
        >

          <div className="max-w-3xl">

            <Eyebrow light>05 / Our Vision</Eyebrow>

            <h2
              className="
                mt-6 text-[32px] font-semibold
                leading-[1.45] tracking-tight
                text-white
                sm:text-[40px] lg:text-[48px]
              "
            >
              以科技連結產業，
              <span className="mt-1 block text-[#C5D8D0]">
                以專業創造長期價值。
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
              我們相信，真正具有價值的科技，
              來自對實際需求的理解，以及對產品品質與服務的堅持。
              寶的寶將持續拓展識別科技與專業設備的應用，
              與客戶及合作夥伴共同成長。
            </p>

            <div className="mt-10 flex flex-wrap gap-3">

              <Link
                href="https://lin.ee/99Ad6LH"
                target="_blank"
                rel="noopener noreferrer"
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
                洽詢合作機會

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

      </section>

      {/* ==================================================
          07. CERTIFICATES
      ================================================== */}

      <section className="bg-white">

        <Certificates certs={certs} />

      </section>

    </main>
  );
}
