
import Link from 'next/link';
import type { Metadata } from 'next';

import {
  QuestionMarkCircleIcon,
  ShieldCheckIcon,
  DocumentCheckIcon,
  ChatBubbleLeftRightIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  InformationCircleIcon,
} from '@heroicons/react/24/outline';

// import { faqGroups } from '@/data/faqs';
// import FAQGroup from '@/components/faq/FAQGroup';
import CustomerServiceFAQ from '@/components/faq/CustomerServiceFAQ';
import Contraindications from '@/components/Contraindications';
import Certificates from '@/components/Certificates';
import ContactSection from '@/components/ContactSection';

// ==================================================
// SEO METADATA
// ==================================================

export const metadata: Metadata = {
  title: '客戶服務｜BDB International 寶的寶',
  description:
    '寶的寶 BDB International 客戶服務中心，提供產品常見問題、設備使用注意事項、品質認證與檢測資訊、技術諮詢及售後服務。',
};

// ==================================================
// CERTIFICATES
// ==================================================

const CERTIFICATES = [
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
// SUPPORT NAVIGATION
// ==================================================

const SUPPORT_LINKS = [
  {
    number: '01',
    Icon: QuestionMarkCircleIcon,
    title: '常見問題',
    en: 'Frequently Asked Questions',
    desc: '了解產品資訊、設備操作與常見使用問題。',
    href: '#faq',
  },
  {
    number: '02',
    Icon: ShieldCheckIcon,
    title: '使用注意事項',
    en: 'Safety & Precautions',
    desc: '了解氧艙使用限制、安全規範及相關注意事項。',
    href: '#precautions',
  },
  {
    number: '03',
    Icon: DocumentCheckIcon,
    title: '品質認證與檢測',
    en: 'Quality & Certification',
    desc: '查閱相關產品認證文件與品質檢測資訊。',
    href: '#certifications',
  },
  {
    number: '04',
    Icon: ChatBubbleLeftRightIcon,
    title: '聯絡與技術支援',
    en: 'Contact & Support',
    desc: '產品諮詢、設備操作及售後服務協助。',
    href: '#contact',
  },
];

const LINE_URL = 'https://lin.ee/99Ad6LH';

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

        <p
          className="
            text-[11px] font-semibold uppercase
            tracking-[0.2em] text-[#557D6C]
            sm:text-xs
          "
        >
          {eyebrow}
        </p>

      </div>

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

// ==================================================
// CUSTOMER SERVICE PAGE
// ==================================================

export default function CustomerServicePage() {
  return (
    <main className="w-full bg-white font-sans text-[#33443D]">

      {/* ==================================================
          01. PAGE HERO
      ================================================== */}

      <section className="border-b border-[#E1E8E3] bg-[#F1F5F2]">

        <div className={`${CONTAINER} py-14 sm:py-20 lg:py-24`}>

          {/* Breadcrumb */}

          <nav
            aria-label="目前頁面位置"
            className="
              mb-10 flex flex-wrap items-center
              gap-3 text-xs text-[#64736B]
            "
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
              客戶服務
            </span>

          </nav>

          {/* Hero Content */}

          <div
            className="
              grid items-center gap-10
              lg:grid-cols-[1.5fr_0.8fr]
              lg:gap-20
            "
          >

            {/* Left Content */}

            <div className="min-w-0">

              <div className="flex items-center gap-3">

                <span
                  aria-hidden="true"
                  className="h-px w-8 shrink-0 bg-[#557D6C]"
                />

                <p
                  className="
                    text-[11px] font-semibold
                    uppercase tracking-[0.22em]
                    text-[#557D6C]
                    sm:text-xs
                  "
                >
                  Customer Service &amp; Support
                </p>

              </div>

              <h1
                className="
                  mt-6 text-[40px] font-semibold
                  leading-[1.3] tracking-tight
                  text-[#0C3028]
                  sm:text-[50px] lg:text-[58px]
                "
              >
                客戶服務
              </h1>

              <p
                className="
                  mt-5 text-xl font-medium
                  leading-relaxed text-[#557D6C]
                  sm:text-[25px]
                "
              >
                專業支援，伴隨每一次產品使用。
              </p>

              <p
                className="
                  mt-6 max-w-2xl
                  text-base leading-[1.95]
                  text-[#64736B]
                  sm:text-[17px]
                "
              >
                從 RFID 晶片識別、讀取設備到氧艙產品，
                寶的寶提供產品諮詢、操作指引、
                使用注意事項及售後服務，
                協助您了解產品資訊與相關應用。
              </p>

              {/* Hero Buttons */}

              <div className="mt-8 flex flex-wrap gap-3">

                <Link
                  href="#faq"
                  className="
                    group inline-flex items-center
                    justify-center gap-5
                    whitespace-nowrap rounded-sm
                    bg-[#0C3028] px-6 py-3.5
                    text-[15px] font-semibold text-white
                    transition-colors duration-200
                    hover:bg-[#245344]
                  "
                >

                  查詢常見問題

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
                    inline-flex items-center
                    justify-center gap-5
                    whitespace-nowrap rounded-sm
                    border border-[#0C3028]
                    px-6 py-3.5
                    text-[15px] font-medium
                    text-[#0C3028]
                    transition-colors duration-200
                    hover:bg-[#DCE8E1]
                  "
                >

                  聯絡客服

                  <ArrowUpRightIcon
                    aria-hidden="true"
                    className="h-4 w-4"
                  />

                </Link>

              </div>

            </div>

            {/* Right Support Information */}

            <div
              className="
                rounded-md border border-[#DCE5DF]
                bg-white p-6
                sm:p-8 lg:p-9
              "
            >

              <div className="flex items-center gap-4">

                <div
                  className="
                    flex h-14 w-14 shrink-0
                    items-center justify-center
                    rounded-md bg-[#EDF3EF]
                    text-[#557D6C]
                  "
                >

                  <ChatBubbleLeftRightIcon
                    aria-hidden="true"
                    className="h-7 w-7"
                  />

                </div>

                <div>

                  <p
                    className="
                      text-[11px] font-semibold
                      uppercase tracking-[0.15em]
                      text-[#557D6C]
                    "
                  >
                    BDB Support
                  </p>

                  <h2 className="mt-2 text-xl font-semibold text-[#0C3028]">
                    需要專人協助？
                  </h2>

                </div>

              </div>

              <p
                className="
                  mt-6 text-[15px]
                  leading-[1.9] text-[#64736B]
                "
              >
                如有產品規格、操作方式、設備維護
                或商業合作相關問題，歡迎與我們聯繫。
              </p>

              {/* Contact Information */}

              <div className="mt-6 space-y-5 border-t border-[#E1E8E3] pt-6">

                <div>

                  <p className="text-xs font-medium text-[#64736B]">
                    服務電話
                  </p>

                  <a
                    href="tel:032871723"
                    className="
                      mt-2 inline-block text-2xl
                      font-semibold tracking-tight
                      tabular-nums text-[#0C3028]
                      transition-colors
                      hover:text-[#557D6C]
                    "
                  >
                    03-2871723
                  </a>

                </div>

                <div>

                  <p className="text-xs font-medium text-[#64736B]">
                    服務時間
                  </p>

                  <p className="mt-2 text-[15px] font-medium text-[#0C3028]">
                    週一至週五 09:00–17:00
                  </p>

                  <p className="mt-1 text-xs text-[#64736B]">
                    例假日休息
                  </p>

                </div>

              </div>

              {/* LINE Button */}

              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group mt-7 flex w-full
                  items-center justify-between gap-4
                  rounded-sm border border-[#DCE5DF]
                  px-5 py-3.5
                  text-sm font-semibold
                  text-[#0C3028]
                  transition-colors duration-200
                  hover:border-[#91B6A7]
                  hover:bg-[#F1F5F2]
                "
              >

                LINE 線上諮詢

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

              </a>

            </div>

          </div>

        </div>

      </section>

      {/* ==================================================
          02. QUICK SUPPORT NAVIGATION
      ================================================== */}

      <section className={`bg-white ${SECTION_SPACING}`}>

        <div className={CONTAINER}>

          <SectionHeading
            eyebrow="Support Center"
            title="我們可以如何協助您？"
            description="依照您的需求，快速查詢相關產品資訊與服務內容。"
          />

          {/* Support Navigation Grid */}

          <div
            className="
              mt-10 grid grid-cols-1 gap-5
              sm:grid-cols-2
              lg:mt-12 lg:grid-cols-4 lg:gap-6
            "
          >

            {SUPPORT_LINKS.map((item) => (
              <Link
                key={item.number}
                href={item.href}
                className="
                  group flex h-full min-w-0
                  flex-col rounded-md
                  border border-[#DCE5DF]
                  bg-white p-6
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-[#91B6A7]
                  hover:shadow-[0_8px_30px_rgba(12,48,40,0.06)]
                  motion-reduce:transform-none
                  motion-reduce:transition-none
                "
              >

                {/* Icon */}

                <div className="flex items-center justify-between gap-3">

                  <div
                    className="
                      flex h-12 w-12 shrink-0
                      items-center justify-center
                      rounded-md bg-[#F1F5F2]
                      text-[#557D6C]
                      transition-colors duration-200
                      group-hover:bg-[#E1EBE5]
                    "
                  >

                    <item.Icon
                      aria-hidden="true"
                      className="h-6 w-6"
                    />

                  </div>

                  <span
                    className="
                      text-xs font-medium
                      tabular-nums tracking-wider
                      text-[#87978E]
                    "
                  >
                    / {item.number}
                  </span>

                </div>

                {/* Title */}

                <h3
                  className="
                    mt-6 text-[20px] font-semibold
                    leading-relaxed tracking-tight
                    text-[#0C3028]
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    mt-2 min-h-[36px]
                    text-xs leading-relaxed
                    text-[#64736B]
                  "
                >
                  {item.en}
                </p>

                {/* Description */}

                <p
                  className="
                    mt-4 flex-1 text-[15px]
                    leading-[1.9] text-[#64736B]
                  "
                >
                  {item.desc}
                </p>

                {/* Bottom Link */}

                <div
                  className="
                    mt-6 flex items-center
                    justify-between gap-3
                    border-t border-[#E1E8E3]
                    pt-4
                  "
                >

                  <span className="text-sm font-semibold text-[#0C3028]">
                    查看資訊
                  </span>

                  <ArrowRightIcon
                    aria-hidden="true"
                    className="
                      h-[18px] w-[18px]
                      shrink-0 text-[#557D6C]
                      transition-transform duration-200
                      group-hover:translate-x-1
                      motion-reduce:transition-none
                    "
                  />

                </div>

              </Link>
            ))}

          </div>

        </div>

      </section>

      {/* 03. FAQ */}
      <section
        id="faq"
        className={`
          scroll-mt-28 border-y
          border-[#E1E8E3] bg-[#F5F7F5]
          ${SECTION_SPACING}
        `}
      >
        <div className={CONTAINER}>

          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="常見問題"
            description="依產品類型查詢設備資訊、操作方式及售後服務。"
          />

          <div className="mt-8 lg:mt-10">
            <CustomerServiceFAQ />
          </div>

          <p className="mt-5 text-[13px] leading-[1.9] text-[#64736B]">
            涉及個人或寵物健康狀況及氧艙使用適用性，
            請由醫師或獸醫師進行專業評估。
          </p>

        </div>
      </section>

      {/* ==================================================
          04. SAFETY & PRECAUTIONS
      ================================================== */}

      <section
        id="precautions"
        className="scroll-mt-28 bg-white"
      >

        <Contraindications />

      </section>

      {/* ==================================================
          05. QUALITY & CERTIFICATION
      ================================================== */}

      <section
        id="certifications"
        className="scroll-mt-28 border-t border-[#E1E8E3] bg-white"
      >

        <Certificates certs={CERTIFICATES} />

      </section>

      {/* ==================================================
          06. SUPPORT CTA
      ================================================== */}

      <section className="border-y border-[#DCE5DF] bg-[#EDF3EF]">

        <div
          className={`
            ${CONTAINER}
            flex flex-col items-start
            justify-between gap-7 py-12
            md:flex-row md:items-center
            lg:py-14
          `}
        >

          <div className="max-w-2xl">

            <p
              className="
                text-[11px] font-semibold
                uppercase tracking-[0.2em]
                text-[#557D6C]
              "
            >
              We're Here to Help
            </p>

            <h2
              className="
                mt-4 text-[28px] font-semibold
                leading-relaxed tracking-tight
                text-[#0C3028]
                sm:text-[34px]
              "
            >
              尚未找到您需要的資訊？
            </h2>

            <p
              className="
                mt-4 text-[15px] leading-[1.9]
                text-[#64736B]
                sm:text-base
              "
            >
              歡迎透過官方 LINE 或下方聯絡表單，
              讓我們進一步了解您的需求並提供相關協助。
            </p>

          </div>

          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group inline-flex w-full shrink-0
              items-center justify-between gap-10
              whitespace-nowrap rounded-sm
              bg-[#0C3028] px-6 py-4
              text-[15px] font-semibold text-white
              transition-colors duration-200
              hover:bg-[#245344]
              sm:w-auto sm:min-w-[200px]
            "
          >

            聯絡客服團隊

            <ArrowUpRightIcon
              aria-hidden="true"
              className="
                h-4 w-4 shrink-0
                transition-transform duration-200
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
                motion-reduce:transition-none
              "
            />

          </a>

        </div>

      </section>

      {/* ==================================================
          07. CONTACT FORM
      ================================================== */}

      <section
        id="contact"
        className="scroll-mt-28 bg-white"
      >

        <ContactSection />

      </section>

    </main>
  );
}
