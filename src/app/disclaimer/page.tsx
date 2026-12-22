
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  InformationCircleIcon,
} from '@heroicons/react/24/outline';

export const metadata: Metadata = {
  title: '免責聲明｜BDB International 寶的寶',
  description:
    '寶的寶有限公司官方網站免責聲明，包含網站資訊、RFID 晶片、氧艙設備、產品使用及相關責任說明。',
};

// ==================================================
// DISCLAIMER CONTENT
// ==================================================

const DISCLAIMER_SECTIONS = [
  {
    number: '01',
    title: '網站資訊與適用範圍',
    en: 'General Information',
    paragraphs: [
      '本網站由寶的寶有限公司（BDB International Co., Ltd.）經營，所提供之產品資訊、技術資料、應用說明及科普內容，主要作為一般知識、產品介紹與使用參考。',
      '本網站所涉及之產品包括 RFID 識別晶片、溫感晶片、讀取設備、寵物高壓氧艙、人用微壓氧艙及其他相關產品。各項產品之適用範圍、功能與使用條件，應以實際產品規格、操作說明及適用法規為準。',
    ],
  },
  {
    number: '02',
    title: '非醫療建議聲明',
    en: 'Medical Disclaimer',
    paragraphs: [
      '本網站所提供之氧氣支持、高壓氧、微壓氧、動物照護、運動恢復及健康管理相關資訊，僅供一般科普與知識參考，不構成醫療診斷、治療建議或療效保證。',
      '相關內容不應被視為診斷、治療、預防或緩解任何疾病之依據，亦不得作為取代專業醫療服務之方式。',
      '如涉及個人健康狀況、疾病、運動傷害、寵物疾病或術後照護等事項，請諮詢合格醫師、獸醫師或相關專業人員。',
    ],
  },
  {
    number: '03',
    title: '產品功能與使用限制',
    en: 'Product Function & Limitations',
    paragraphs: [
      '各項產品之功能、性能及適用性，可能因產品型號、使用環境、操作方式、相容設備及個別使用條件而有所差異。',
      'RFID 晶片、溫感晶片及讀取設備所提供之識別與溫度資訊，應依產品設計目的及操作規範使用。溫度感測資訊不應作為疾病診斷或臨床判斷之唯一依據。',
      '氧艙設備應依其產品定位、操作指引、安全規範及適用條件使用。本公司不對任何特定健康目的、個別使用結果或疾病改善效果作出保證。',
      '各項產品是否屬於醫療器材，以及其核准用途與適用規範，應依個別產品及所在地主管機關之認定為準。',
    ],
  },
  {
    number: '04',
    title: '研究資料與科普內容',
    en: 'Research & Educational Content',
    paragraphs: [
      '本網站所引用之公開文獻、研究資料、文章及科普影音，主要用於協助使用者理解相關技術、產品原理與應用概念。',
      '不同研究可能具有不同之研究條件、設備規格、壓力設定、氧氣濃度、受試對象及研究方法，其研究結果不一定適用於本公司所提供之產品。',
      '本網站引用之研究結果，不代表本公司對特定產品功能或使用效果作出相同之聲明、承諾或保證。',
    ],
  },
  {
    number: '05',
    title: '產品資訊與第三方內容',
    en: 'Product Information & External Content',
    paragraphs: [
      '本公司致力於提供正確且適時更新之產品資訊，但網站所列規格、圖片、包裝、功能及相關內容，可能因產品更新或供應條件而有所調整。',
      '本網站可能包含第三方網站、社群媒體、研究機構或其他外部資訊來源之連結。第三方內容由其各自提供者負責，本公司不保證其完整性、即時性或適用性。',
      '實際交易條件、產品規格、保固及售後服務內容，應以雙方確認之報價文件、合約及相關產品文件為準。',
    ],
  },
  {
    number: '06',
    title: '責任範圍與聲明更新',
    en: 'Liability & Updates',
    paragraphs: [
      '使用者應依產品操作說明、安全注意事項及適用條件正確使用相關設備。如對產品功能或操作方式有所疑問，建議於使用前與本公司或相關專業人員確認。',
      '因未依操作指引使用、擅自修改設備或其他不當使用情形所產生之責任，應依實際情況、雙方約定及適用法令認定。',
      '本公司得視產品發展、網站內容及相關規範之變動，適時更新本免責聲明。本聲明不排除或限制依法不得排除或限制之責任，亦不影響消費者依法享有之權益。',
    ],
  },
];

// ==================================================
// SHARED STYLES
// ==================================================

const CONTAINER =
  'mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12';

// ==================================================
// DISCLAIMER PAGE
// ==================================================

export default function DisclaimerPage() {
  return (
    <main className="w-full bg-white font-sans text-[#33443D]">

      {/* ==================================================
          01. PAGE HEADER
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
              免責聲明
            </span>
          </nav>

          {/* Page Title */}

          <div className="max-w-4xl">

            <div className="flex items-center gap-3">

              <span
                aria-hidden="true"
                className="h-px w-8 shrink-0 bg-[#557D6C]"
              />

              <p
                className="
                  text-[11px] font-semibold
                  uppercase tracking-[0.22em]
                  text-[#557D6C] sm:text-xs
                "
              >
                Legal Information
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
              免責聲明
            </h1>

            <p
              className="
                mt-4 text-sm font-medium
                tracking-[0.08em]
                text-[#557D6C] sm:text-base
              "
            >
              Disclaimer
            </p>

            <p
              className="
                mt-6 max-w-3xl text-base
                leading-[1.95] text-[#64736B]
                sm:text-[17px]
              "
            >
              為確保您充分了解本網站資訊、產品功能及相關使用限制，
              請於瀏覽網站或使用相關產品前，閱讀以下聲明內容。
            </p>

          </div>

        </div>

      </section>

      {/* ==================================================
          02. DISCLAIMER CONTENT
      ================================================== */}

      <section className="bg-white py-12 sm:py-16 lg:py-20">

        <div className={CONTAINER}>

          <div
            className="
              grid items-start gap-12
              lg:grid-cols-[240px_minmax(0,1fr)]
              lg:gap-16
            "
          >

            {/* ==========================================
                LEFT — TABLE OF CONTENTS
            ========================================== */}

            <aside className="lg:sticky lg:top-28">

              <nav
                aria-label="免責聲明目錄"
                className="
                  rounded-md border border-[#E1E8E3]
                  bg-[#F8FAF8] p-5 sm:p-6
                "
              >

                <p
                  className="
                    text-[11px] font-semibold uppercase
                    tracking-[0.18em] text-[#557D6C]
                  "
                >
                  Contents
                </p>

                <h2 className="mt-3 text-lg font-semibold text-[#0C3028]">
                  聲明目錄
                </h2>

                <div className="mt-5 border-t border-[#E1E8E3] pt-4">

                  <ul className="space-y-1">

                    {DISCLAIMER_SECTIONS.map((item) => (
                      <li key={item.number}>

                        <Link
                          href={`#disclaimer-${item.number}`}
                          className="
                            group flex items-start gap-3
                            rounded-sm px-2 py-3
                            text-[14px] leading-relaxed
                            text-[#64736B]
                            transition-colors duration-200
                            hover:bg-[#E9F0EB]
                            hover:text-[#0C3028]
                          "
                        >

                          <span
                            className="
                              shrink-0 pt-0.5 text-xs
                              font-medium tabular-nums
                              text-[#557D6C]
                            "
                          >
                            {item.number}
                          </span>

                          <span>{item.title}</span>

                        </Link>

                      </li>
                    ))}

                  </ul>

                </div>

              </nav>

            </aside>

            {/* ==========================================
                RIGHT — LEGAL CONTENT
            ========================================== */}

            <div className="min-w-0">

              {/* Important Notice */}

              <div
                className="
                  flex items-start gap-4
                  rounded-md border border-[#DCE5DF]
                  bg-[#F5F8F6] p-5 sm:p-6
                "
              >

                <InformationCircleIcon
                  aria-hidden="true"
                  className="mt-0.5 h-6 w-6 shrink-0 text-[#557D6C]"
                />

                <div>

                  <h2 className="text-[15px] font-semibold text-[#0C3028]">
                    重要提醒
                  </h2>

                  <p
                    className="
                      mt-2 text-[14px]
                      leading-[1.95] text-[#64736B]
                    "
                  >
                    本網站之產品及科普資訊不構成醫療診斷、
                    治療建議或療效保證。實際產品使用應遵循
                    相關操作指引、適用規範及專業人員建議。
                  </p>

                </div>

              </div>

              {/* Disclaimer Sections */}

              <div className="mt-10 sm:mt-12">

                {DISCLAIMER_SECTIONS.map((item) => (
                  <article
                    key={item.number}
                    id={`disclaimer-${item.number}`}
                    className="
                      scroll-mt-28
                      border-b border-[#E1E8E3]
                      py-8 first:pt-0
                      last:border-b-0
                      sm:py-10
                    "
                  >

                    {/* Section Heading */}

                    <div className="flex items-start gap-4 sm:gap-5">

                      <span
                        className="
                          mt-1 flex h-9 w-9 shrink-0
                          items-center justify-center
                          rounded-sm bg-[#EDF3EF]
                          text-[13px] font-semibold
                          tabular-nums text-[#557D6C]
                          sm:h-11 sm:w-11
                        "
                      >
                        {item.number}
                      </span>

                      <div className="min-w-0">

                        <h2
                          className="
                            text-[23px] font-semibold
                            leading-relaxed tracking-tight
                            text-[#0C3028]
                            sm:text-[27px]
                          "
                        >
                          {item.title}
                        </h2>

                        <p
                          className="
                            mt-1.5 text-[12px]
                            font-medium tracking-wide
                            text-[#557D6C]
                            sm:text-[13px]
                          "
                        >
                          {item.en}
                        </p>

                      </div>

                    </div>

                    {/* Paragraphs */}

                    <div
                      className="
                        mt-6 space-y-5
                        text-[15px] leading-[2]
                        text-[#64736B]
                        sm:text-base
                      "
                    >

                      {item.paragraphs.map((paragraph, index) => (
                        <p key={index}>
                          {paragraph}
                        </p>
                      ))}

                    </div>

                  </article>
                ))}

              </div>

              {/* ==========================================
                  CONTACT INFORMATION
              ========================================== */}

              <div
                className="
                  mt-8 rounded-md
                  border border-[#E1E8E3]
                  bg-[#F5F7F5]
                  p-6 sm:p-8
                "
              >

                <p
                  className="
                    text-[11px] font-semibold
                    uppercase tracking-[0.18em]
                    text-[#557D6C]
                  "
                >
                  Contact Information
                </p>

                <h2
                  className="
                    mt-3 text-xl font-semibold
                    tracking-tight text-[#0C3028]
                    sm:text-2xl
                  "
                >
                  聲明內容與產品資訊諮詢
                </h2>

                <p
                  className="
                    mt-4 text-[15px] leading-[1.95]
                    text-[#64736B]
                  "
                >
                  如您對本免責聲明、產品資訊或相關使用規範
                  有任何疑問，歡迎透過客戶服務中心與我們聯繫。
                </p>

                <Link
                  href="/customer-service"
                  className="
                    group mt-6 inline-flex items-center
                    gap-4 rounded-sm bg-[#0C3028]
                    px-5 py-3 text-sm font-semibold
                    text-white transition-colors duration-200
                    hover:bg-[#245344]
                  "
                >
                  前往客戶服務

                  <ArrowUpRightIcon
                    aria-hidden="true"
                    className="
                      h-4 w-4 transition-transform duration-200
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5
                      motion-reduce:transition-none
                    "
                  />

                </Link>

              </div>

              {/* Company Information */}

              <div
                className="
                  mt-10 border-t border-[#E1E8E3]
                  pt-7
                "
              >

                <p className="text-[15px] font-semibold text-[#0C3028]">
                  寶的寶有限公司
                </p>

                <p className="mt-2 text-sm text-[#64736B]">
                  BDB International Co., Ltd.
                </p>

              </div>

              {/* Back to Home */}

              <Link
                href="/"
                className="
                  group mt-8 inline-flex items-center
                  gap-3 text-sm font-medium
                  text-[#557D6C]
                  transition-colors duration-200
                  hover:text-[#0C3028]
                "
              >

                <ArrowLeftIcon
                  aria-hidden="true"
                  className="
                    h-4 w-4 transition-transform duration-200
                    group-hover:-translate-x-1
                    motion-reduce:transition-none
                  "
                />

                返回首頁

              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
