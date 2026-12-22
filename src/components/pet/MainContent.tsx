import Link from 'next/link';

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

// ==================================================
// SHARED STYLES
// ==================================================

const CONTAINER =
  'mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12';

const SECTION_SPACING =
  'py-12 sm:py-14 lg:py-16';

// ==================================================
// PRODUCT HIGHLIGHTS
// ==================================================

const HIGHLIGHTS = [
  {
    value: '2.0',
    unit: 'ATA',
    label: '最高工作壓力',
    en: 'Maximum Working Pressure',
  },
  {
    value: '20+',
    unit: '',
    label: '實際落地場域',
    en: 'Installed Locations',
  },
  {
    value: '自主製氧',
    unit: '',
    label: '內建分子篩製氧系統',
    en: 'Integrated Oxygen Generation',
  },
  {
    value: 'ICU',
    unit: '',
    label: '重症照護支援',
    en: 'Intensive Care Support',
  },
];

// ==================================================
// CORE APPLICATIONS
// ==================================================

const APPLICATIONS = [
  {
    en: 'Hyperbaric Oxygen',
    title: '高壓氧功能',
    metric: '1.1–2.0 ATA',
    desc: '提供可設定壓力的富氧環境，供獸醫師依動物狀況與照護目的評估使用。',
  },
  {
    en: 'Intensive Care Support',
    title: 'ICU 照護支援',
    metric: '供氧 × 恆溫',
    desc: '結合設備供氧與溫度管理功能，依原廠確認的 ICU 運行條件及院方照護流程規劃使用。',
  },
];

// ==================================================
// CORE FEATURES
// ==================================================

const FEATURES = [
  {
    Icon: CpuChipIcon,
    en: 'Plug-and-Play',
    title: '分子篩製氧，即插即用',
    desc: '直接從環境空氣中分離並濃縮氧氣，不需外接氧氣鋼瓶或定期補充氧氣。完成安裝及安全確認後，接上符合規格的電源即可啟用。',
  },
  {
    Icon: Squares2X2Icon,
    en: 'Independent Chambers',
    title: '雙層艙體，獨立控制',
    desc: '上艙適合中小型動物，下艙提供大型動物較充裕的空間。兩艙可獨立控制並同時使用，實際運行模式組合依設備設定為準。',
  },
  {
    Icon: ShieldCheckIcon,
    en: 'Environment & Safety',
    title: '環境控制與操作管理',
    desc: '整合可設定艙溫、多重洩壓機制、緊急按鈕及藍光、紅光、紅外線光源，兼顧設備管理與不同照護需求。',
  },
];

// ==================================================
// APPLICATION VENUES
// ==================================================

const VENUES = [
  {
    Icon: BuildingOffice2Icon,
    title: '動物醫院／診所',
    en: 'Veterinary Clinics',
  },
  {
    Icon: HeartIcon,
    title: '動物復健中心',
    en: 'Animal Rehabilitation',
  },
  {
    Icon: ShieldCheckIcon,
    title: '寵物照護中心',
    en: 'Pet Care Centers',
  },
  {
    Icon: HomeModernIcon,
    title: '寵物住宿場域',
    en: 'Pet Boarding',
  },
  {
    Icon: BuildingStorefrontIcon,
    title: '犬舍／貓舍',
    en: 'Kennels & Catteries',
  },
  {
    Icon: Squares2X2Icon,
    title: '其他專業場域',
    en: 'Professional Facilities',
  },
];

// ==================================================
// FAQ
// ==================================================

const SUITABILITY = [
  {
    question: '高壓氧與 ICU 照護有什麼不同？',
    answer:
      '高壓氧功能著重加壓下的氧氣支持；ICU 照護著重個別動物的氧氣需求、環境管理及臨床監護。兩者的運行條件與使用目的不同，不能直接將高壓氧的壓力、氧濃度或使用時程套用於 ICU。',
  },
  {
    question: 'ICU 可以長時間使用嗎？',
    answer:
      '須先確認設備 ICU 運行條件、連續使用限制、氧氣與二氧化碳管理、通風及必要監測配置，並由獸醫師依病況評估，不宜僅依高壓氧功能的規格判定長時間使用是否適合。',
  },
  {
    question: '術後、創傷或神經系統相關個案適合嗎？',
    answer:
      '是否使用高壓氧或 ICU 照護支援，應依動物病況、臨床需求及既有治療計畫，由獸醫師個別評估。',
  },
  {
    question: '一般健康寵物、高齡動物或復健期間可以使用嗎？',
    answer:
      '不同動物的身體狀況與照護目標不盡相同，並非所有動物均適合高壓環境。建議先由獸醫師確認適用性。',
  },
  {
    question: '每隻動物的設定與使用時間都一樣嗎？',
    answer:
      '不一定。壓力、供氧條件、使用時間與頻率應依動物狀況、使用目的、原廠操作指引及獸醫師專業評估設定。',
  },
];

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
                高壓氧 × ICU

                <span className="block text-[#557D6C]">
                  整合式動物氧艙系統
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
                結合高壓氧、ICU 照護支援、
                分子篩自主製氧與雙艙設計，
                為動物醫院及專業照護場域提供更具彈性的設備配置。
                無須外接氧氣鋼瓶，簡化安裝與日常管理。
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
                  洽詢設備資訊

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
                  查看完整規格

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
            title="不同照護需求，共用整合式設備"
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
          >
            
          </div>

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
          APPLICATION VENUES
      ================================================== */}

      <section className={`bg-[#0C3028] ${SECTION_SPACING}`}>
        <div className={CONTAINER}>

          <SectionHeading
            eyebrow="Built for Animal Care"
            title="從動物醫院到專業照護場域"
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
            ICU 與醫療用途須由獸醫專業團隊評估及監護；
            其他場域依設備適用範圍、環境與管理條件評估導入。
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
                title="常見使用問題"
                description="實際使用模式、壓力、供氧條件與時間應依獸醫師評估及設備操作指引決定。"
              />

              <Link
                href="/customer-service#precautions"
                className="
                  group mt-5 inline-flex items-center
                  gap-3 text-sm font-medium
                  text-[#557D6C] hover:text-[#0C3028]
                "
              >
                查看使用注意事項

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
              本頁為產品與一般照護資訊，
              不取代獸醫師診斷、治療或臨床判斷，
              亦不保證特定疾病療效。請參閱

              <Link
                href="/disclaimer"
                className="
                  mx-1 font-medium text-[#0C3028]
                  underline underline-offset-4
                  hover:text-[#557D6C]
                "
              >
                免責聲明
              </Link>
              。
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}