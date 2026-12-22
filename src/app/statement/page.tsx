
import Link from 'next/link';
import type { Metadata } from 'next';

import {
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  ArrowUpRightIcon,
  ArrowLeftIcon,
} from '@heroicons/react/24/outline';

export const metadata: Metadata = {
  title: '特別聲明｜BDB International 寶的寶',
  description:
    '寶的寶有限公司氧艙設備安全聲明，包含壓力管理、氧氣濃度、氧分壓、防火安全及設備使用注意事項。',
};

// ==================================================
// SHARED STYLES
// ==================================================

const CONTAINER =
  'mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12';

const PARAGRAPH =
  'text-[15px] leading-[2] text-[#64736B] sm:text-base';

// ==================================================
// NAVIGATION
// ==================================================

const CONTENTS = [
  {
    number: '01',
    title: '產品安全與設計原則',
    id: 'product-safety',
  },
  {
    number: '02',
    title: '氧氣濃度與燃燒風險',
    id: 'oxygen-concentration',
  },
  {
    number: '03',
    title: '高壓環境與氧分壓',
    id: 'oxygen-pressure',
  },
  {
    number: '04',
    title: '設備使用安全規範',
    id: 'safety-guidelines',
  },
  {
    number: '05',
    title: '參考資料與適用範圍',
    id: 'references',
  },
];

// ==================================================
// OXYGEN CONCENTRATION
// ==================================================

const OXYGEN_LEVELS = [
  {
    value: '約 20.9%',
    title: '一般大氣環境',
    en: 'Ambient Air',
    description:
      '一般乾燥空氣中的氧氣體積濃度，常作為比較氧氣環境與燃燒特性的基準。',
    color: 'text-[#0C3028]',
    background: 'bg-[#F1F5F2]',
  },
  {
    value: '> 23.5%',
    title: '富氧環境',
    en: 'Oxygen-Enriched Atmosphere',
    description:
      '部分職業安全規範採用此數值作為富氧環境判定門檻。氧氣濃度提高可能增加材料引燃及火焰蔓延的風險。',
    color: 'text-amber-800',
    background: 'bg-amber-50',
  },
  {
    value: '> 40%',
    title: '較高氧氣濃度環境',
    en: 'High Oxygen Concentration',
    description:
      '氧氣濃度進一步提高時，材料燃燒特性可能顯著改變，須依實際壓力、材料及設備條件進行專業安全評估。',
    color: 'text-red-800',
    background: 'bg-red-50',
  },
];

// ==================================================
// SAFETY GUIDELINES
// ==================================================

const SAFETY_GUIDELINES = [
  {
    title: '遵循設備操作規範',
    desc: '依照個別產品型號的操作手冊、適用條件與安全注意事項使用設備，不得擅自調整或超出規定運行範圍。',
  },
  {
    title: '嚴格管理火源與可燃物',
    desc: '禁止明火、吸菸及其他可能產生點火風險的行為。艙內物品、電氣設備及相關配件應符合個別設備的使用規範。',
  },
  {
    title: '維持適當的環境條件',
    desc: '依設備要求維持適當的通風、溫度及周邊使用環境，避免設備散熱受阻或其他異常運行情形。',
  },
  {
    title: '定期檢查與維護',
    desc: '依產品維護指引檢查艙體、管路、控制系統及相關安全裝置，發現異常時應停止使用並聯絡專業服務人員。',
  },
  {
    title: '確認使用適用性',
    desc: '涉及個人健康狀況、寵物疾病、術後照護或特殊使用需求時，應事先諮詢合格醫師、獸醫師或相關專業人員。',
  },
];

// ==================================================
// REFERENCE SOURCES
// ==================================================

const REFERENCES = [
  {
    organization: 'NASA',
    title: 'Oxygen Compatibility Assessment and Hazards Evaluation',
    description:
      '氧氣環境中的材料相容性、點火風險與系統安全評估相關資料。',
    href: 'https://www.nasa.gov/centers-and-facilities/white-sands/oxygen-compatibility-assessment-and-hazards-evaluation/',
  },
  {
    organization: 'NFPA',
    title: 'NFPA 99 — Health Care Facilities Code',
    description:
      '醫療設施及相關高壓氧設施的安全管理與防火規範。',
    href: 'https://www.nfpa.org/',
  },
  {
    organization: 'OSHA',
    title: 'Occupational Safety and Health Standards',
    description:
      '職業安全、氧氣環境及密閉空間相關風險管理規範。',
    href: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1202',
  },
];

// ==================================================
// SHARED SECTION COMPONENT
// ==================================================

function StatementSection({
  id,
  number,
  title,
  en,
  children,
}: {
  id: string;
  number: string;
  title: string;
  en: string;
  children: React.ReactNode;
}) {
  return (
    <article
      id={id}
      className="
        scroll-mt-28 border-b
        border-[#E1E8E3]
        py-10 first:pt-0
        last:border-b-0
        sm:py-12
      "
    >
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
          {number}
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
            {title}
          </h2>

          <p
            className="
              mt-1.5 text-[12px]
              font-medium tracking-wide
              text-[#557D6C]
              sm:text-[13px]
            "
          >
            {en}
          </p>

        </div>

      </div>

      <div className="mt-7 space-y-5">
        {children}
      </div>

    </article>
  );
}

// ==================================================
// STATEMENT PAGE
// ==================================================

export default function StatementPage() {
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
              特別聲明
            </span>

          </nav>

          {/* Page Heading */}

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
                Safety &amp; Legal Information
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
              特別聲明
            </h1>

            <p
              className="
                mt-4 text-sm font-medium
                tracking-[0.08em]
                text-[#557D6C] sm:text-base
              "
            >
              Safety Statement
            </p>

            <p
              className="
                mt-6 max-w-3xl text-base
                leading-[1.95] text-[#64736B]
                sm:text-[17px]
              "
            >
              寶的寶重視產品安全、設備品質及使用環境管理。
              本聲明旨在說明氧艙設備的安全設計理念、
              氧氣環境相關風險及使用注意事項。
            </p>

          </div>

        </div>

      </section>

      {/* ==================================================
          02. STATEMENT CONTENT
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
                aria-label="特別聲明目錄"
                className="
                  rounded-md border border-[#E1E8E3]
                  bg-[#F8FAF8] p-5 sm:p-6
                "
              >

                <p
                  className="
                    text-[11px] font-semibold
                    uppercase tracking-[0.18em]
                    text-[#557D6C]
                  "
                >
                  Contents
                </p>

                <h2 className="mt-3 text-lg font-semibold text-[#0C3028]">
                  聲明目錄
                </h2>

                <ul className="mt-5 space-y-1 border-t border-[#E1E8E3] pt-4">

                  {CONTENTS.map((item) => (
                    <li key={item.id}>

                      <Link
                        href={`#${item.id}`}
                        className="
                          flex items-start gap-3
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

              </nav>

            </aside>

            {/* ==========================================
                RIGHT — STATEMENT CONTENT
            ========================================== */}

            <div className="min-w-0">

              {/* Safety Notice */}

              <div
                className="
                  flex items-start gap-4
                  rounded-md border border-[#DCE5DF]
                  bg-[#F5F8F6] p-5 sm:p-6
                "
              >

                <ShieldCheckIcon
                  aria-hidden="true"
                  className="mt-0.5 h-7 w-7 shrink-0 text-[#557D6C]"
                />

                <div>

                  <h2 className="text-base font-semibold text-[#0C3028]">
                    安全管理是設備使用的基本原則
                  </h2>

                  <p className="mt-2 text-[14px] leading-[1.95] text-[#64736B]">
                    氧艙安全涉及設備壓力、氧氣濃度、
                    材料相容性、電氣設計、通風、
                    操作管理及維護等多項因素。
                    不應僅以單一壓力或氧氣濃度數值判定設備安全性。
                  </p>

                </div>

              </div>

              <div className="mt-10 sm:mt-12">

                {/* ======================================
                    01. PRODUCT SAFETY
                ====================================== */}

                <StatementSection
                  id="product-safety"
                  number="01"
                  title="產品安全與設計原則"
                  en="Product Safety & Design Principles"
                >

                  <p className={PARAGRAPH}>
                    寶的寶所提供之氧艙設備，
                    涵蓋寵物高壓氧艙及人用微壓氧艙等產品系列。
                    不同產品依其設計目的、應用場域及使用需求，
                    具有不同的運行壓力、氧氣供應方式及設備規格。
                  </p>

                  <p className={PARAGRAPH}>
                    本公司重視設備品質、運行穩定性與使用安全，
                    並依個別產品之技術規格、操作指引及適用規範，
                    提供相關產品資訊與使用管理建議。
                  </p>

                  {/* Safety Factors */}

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

                    {[
                      '壓力管理',
                      '氧氣管理',
                      '設備控制',
                      '使用安全',
                    ].map((item) => (
                      <div
                        key={item}
                        className="
                          flex min-w-0 flex-col
                          items-center justify-center
                          rounded-md border border-[#DCE5DF]
                          bg-[#F5F8F6] px-3 py-6
                          text-center
                        "
                      >

                        <ShieldCheckIcon
                          aria-hidden="true"
                          className="h-6 w-6 text-[#557D6C]"
                        />

                        <p className="mt-3 text-sm font-medium text-[#0C3028]">
                          {item}
                        </p>

                      </div>
                    ))}

                  </div>

                  <p className={PARAGRAPH}>
                    實際運行參數、安全限制及適用條件，
                    應以個別產品之正式技術文件及操作手冊為準。
                  </p>

                </StatementSection>

                {/* ======================================
                    02. OXYGEN CONCENTRATION
                ====================================== */}

                <StatementSection
                  id="oxygen-concentration"
                  number="02"
                  title="氧氣濃度與燃燒風險"
                  en="Oxygen Concentration & Fire Risk"
                >

                  <p className={PARAGRAPH}>
                    氧氣本身並非可燃氣體，但具有助燃特性。
                    當環境氧氣濃度提高時，
                    部分材料可能更容易被引燃，
                    且燃燒速率與火焰蔓延情形可能發生變化。
                  </p>

                  {/* Oxygen Risk Cards */}

                  <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">

                    {OXYGEN_LEVELS.map((item) => (
                      <div
                        key={item.value}
                        className={`
                          flex h-full min-w-0
                          flex-col rounded-md
                          border border-[#E1E8E3]
                          p-5 sm:p-6
                          ${item.background}
                        `}
                      >

                        <p
                          className={`
                            text-[28px] font-semibold
                            tracking-tight tabular-nums
                            ${item.color}
                          `}
                        >
                          {item.value}
                        </p>

                        <h3
                          className={`
                            mt-4 text-[16px]
                            font-semibold
                            ${item.color}
                          `}
                        >
                          {item.title}
                        </h3>

                        <p className="mt-2 text-[12px] leading-relaxed text-[#64736B]">
                          {item.en}
                        </p>

                        <p className="mt-4 text-[14px] leading-[1.9] text-[#64736B]">
                          {item.description}
                        </p>

                      </div>
                    ))}

                  </div>

                  {/* Safety Clarification */}

                  <div
                    className="
                      flex items-start gap-3
                      rounded-md border border-amber-200
                      bg-amber-50 p-5
                    "
                  >

                    <ExclamationTriangleIcon
                      aria-hidden="true"
                      className="mt-0.5 h-6 w-6 shrink-0 text-amber-700"
                    />

                    <div>

                      <h3 className="text-sm font-semibold text-amber-900">
                        氧氣濃度並非單一安全判定依據
                      </h3>

                      <p className="mt-2 text-[14px] leading-[1.9] text-amber-900/80">
                        上述數值僅作為氧氣環境的科普說明，
                        並非氧艙設備的通用安全界限或正式風險分級。
                        實際燃燒風險仍須考量壓力、材料、
                        點火源、溫度及其他環境條件。
                      </p>

                    </div>

                  </div>

                </StatementSection>

                {/* ======================================
                    03. OXYGEN PARTIAL PRESSURE
                ====================================== */}

                <StatementSection
                  id="oxygen-pressure"
                  number="03"
                  title="高壓環境與氧分壓"
                  en="Pressure & Oxygen Partial Pressure"
                >

                  <p className={PARAGRAPH}>
                    在加壓環境中，即使氧氣體積濃度維持不變，
                    氧氣分壓仍會隨環境絕對壓力提高。
                    因此，評估氧艙設備相關風險時，
                    除氧氣濃度外，亦應考量氧分壓與實際運行條件。
                  </p>

                  {/* Formula */}

                  <div
                    className="
                      rounded-md border border-[#DCE5DF]
                      bg-[#F1F5F2] p-6
                      sm:p-8
                    "
                  >

                    <p
                      className="
                        text-[11px] font-semibold
                        uppercase tracking-[0.18em]
                        text-[#557D6C]
                      "
                    >
                      Oxygen Partial Pressure
                    </p>

                    <h3 className="mt-4 text-xl font-semibold text-[#0C3028]">
                      氧分壓基本關係
                    </h3>

                    <div
                      className="
                        mt-6 rounded-sm border
                        border-[#DCE5DF] bg-white
                        px-4 py-7 text-center
                      "
                    >

                      <p
                        className="
                          text-[20px] font-semibold
                          leading-relaxed tracking-tight
                          text-[#0C3028]
                          sm:text-[26px]
                        "
                      >
                        P<sub>O₂</sub> = F<sub>O₂</sub> × P<sub>abs</sub>
                      </p>

                      <p className="mt-4 text-sm text-[#64736B]">
                        氧分壓 = 氧氣體積比例 × 環境絕對壓力
                      </p>

                    </div>

                    <div className="mt-6 space-y-3 text-sm leading-relaxed text-[#64736B]">

                      <p>
                        <strong className="font-semibold text-[#0C3028]">
                          P<sub>O₂</sub>
                        </strong>
                        {' — '}氧氣分壓
                      </p>

                      <p>
                        <strong className="font-semibold text-[#0C3028]">
                          F<sub>O₂</sub>
                        </strong>
                        {' — '}氧氣體積比例
                      </p>

                      <p>
                        <strong className="font-semibold text-[#0C3028]">
                          P<sub>abs</sub>
                        </strong>
                        {' — '}環境絕對壓力
                      </p>

                    </div>

                  </div>

                  {/* Example Table */}

                  <div
                    className="
                      overflow-x-auto rounded-md
                      border border-[#DCE5DF]
                    "
                  >

                    <table className="w-full min-w-[340px] text-left">

                      <thead className="bg-[#F1F5F2]">

                        <tr className="text-sm font-semibold text-[#0C3028]">

                          <th scope="col" className="px-4 py-4 sm:px-6">
                            絕對壓力
                          </th>

                          <th scope="col" className="px-4 py-4 sm:px-6">
                            氧氣濃度
                          </th>

                          <th scope="col" className="px-4 py-4 sm:px-6">
                            氧分壓
                          </th>

                        </tr>

                      </thead>

                      <tbody className="divide-y divide-[#E1E8E3]">

                        {[
                          ['1.0 ATA', '21%', '0.210 ATA'],
                          ['1.2 ATA', '21%', '0.252 ATA'],
                          ['1.5 ATA', '21%', '0.315 ATA'],
                          ['2.0 ATA', '21%', '0.420 ATA'],
                        ].map(([pressure, oxygen, partialPressure]) => (
                          <tr
                            key={pressure}
                            className="
                              text-[14px] tabular-nums
                              text-[#64736B]
                            "
                          >

                            <td className="whitespace-nowrap px-4 py-4 sm:px-6">
                              {pressure}
                            </td>

                            <td className="px-4 py-4 sm:px-6">
                              {oxygen}
                            </td>

                            <td className="whitespace-nowrap px-4 py-4 font-medium text-[#0C3028] sm:px-6">
                              {partialPressure}
                            </td>

                          </tr>
                        ))}

                      </tbody>

                    </table>

                  </div>

                  <p className="text-[13px] leading-[1.9] text-[#64736B]">
                    註：上述為理論計算示例，
                    僅用於說明環境壓力與氧分壓之間的關係，
                    不代表本公司任何特定產品的實際運行規格、
                    安全界限或建議使用參數。
                  </p>

                </StatementSection>

                {/* ======================================
                    04. SAFETY GUIDELINES
                ====================================== */}

                <StatementSection
                  id="safety-guidelines"
                  number="04"
                  title="設備使用安全規範"
                  en="Equipment Safety Guidelines"
                >

                  <p className={PARAGRAPH}>
                    為維持適當的設備使用環境，
                    使用者及管理人員應遵循個別產品所提供的操作規範、
                    安全注意事項與維護要求。
                  </p>

                  <div className="divide-y divide-[#E1E8E3] rounded-md border border-[#DCE5DF]">

                    {SAFETY_GUIDELINES.map((item) => (
                      <div
                        key={item.title}
                        className="flex items-start gap-4 p-5 sm:p-6"
                      >

                        <ShieldCheckIcon
                          aria-hidden="true"
                          className="mt-0.5 h-6 w-6 shrink-0 text-[#557D6C]"
                        />

                        <div className="min-w-0">

                          <h3 className="text-base font-semibold text-[#0C3028]">
                            {item.title}
                          </h3>

                          <p className="mt-3 text-[14px] leading-[1.95] text-[#64736B] sm:text-[15px]">
                            {item.desc}
                          </p>

                        </div>

                      </div>
                    ))}

                  </div>

                </StatementSection>

                {/* ======================================
                    05. REFERENCES
                ====================================== */}

                <StatementSection
                  id="references"
                  number="05"
                  title="參考資料與適用範圍"
                  en="References & Scope of Application"
                >

                  <p className={PARAGRAPH}>
                    本聲明之氧氣環境與安全風險說明，
                    參考相關公開技術資料及國際安全管理規範，
                    作為一般安全知識與風險理解之用途。
                  </p>

                  <div className="space-y-4">

                    {REFERENCES.map((item) => (
                      <a
                        key={item.organization}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          group block rounded-md
                          border border-[#DCE5DF]
                          bg-white p-5
                          transition-colors duration-200
                          hover:border-[#91B6A7]
                          hover:bg-[#F8FAF8]
                          sm:p-6
                        "
                      >

                        <div className="flex items-start justify-between gap-4">

                          <div className="min-w-0">

                            <p className="text-xs font-semibold tracking-[0.15em] text-[#557D6C]">
                              {item.organization}
                            </p>

                            <h3 className="mt-3 text-[16px] font-semibold leading-relaxed text-[#0C3028]">
                              {item.title}
                            </h3>

                          </div>

                          <ArrowUpRightIcon
                            aria-hidden="true"
                            className="
                              h-5 w-5 shrink-0
                              text-[#557D6C]
                              transition-transform duration-200
                              group-hover:-translate-y-0.5
                              group-hover:translate-x-0.5
                              motion-reduce:transition-none
                            "
                          />

                        </div>

                        <p className="mt-4 text-[14px] leading-[1.9] text-[#64736B]">
                          {item.description}
                        </p>

                      </a>
                    ))}

                  </div>

                  {/* Reference Notice */}

                  <div
                    className="
                      flex items-start gap-3
                      rounded-md border border-[#E1E8E3]
                      bg-[#F5F8F6] p-5
                    "
                  >

                    <InformationCircleIcon
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#557D6C]"
                    />

                    <p className="text-[13px] leading-[1.95] text-[#64736B]">
                      上述資料僅作為安全知識及風險管理之參考，
                      不代表本公司所有產品均取得上述機構之認證、
                      核准或符合其全部規範。
                      實際適用標準與認證範圍，
                      應以個別產品文件及相關主管機關規定為準。
                    </p>

                  </div>

                </StatementSection>

              </div>

              {/* ==========================================
                  SAFETY COMMITMENT
              ========================================== */}

              <div
                className="
                  mt-8 rounded-md
                  border border-[#DCE5DF]
                  bg-[#F1F5F2] p-6 sm:p-8
                "
              >

                <div className="flex items-start gap-4">

                  <div
                    className="
                      flex h-12 w-12 shrink-0
                      items-center justify-center
                      rounded-md bg-white
                      text-[#557D6C]
                    "
                  >

                    <ShieldCheckIcon
                      aria-hidden="true"
                      className="h-7 w-7"
                    />

                  </div>

                  <div>

                    <p
                      className="
                        text-[11px] font-semibold
                        uppercase tracking-[0.18em]
                        text-[#557D6C]
                      "
                    >
                      Our Commitment
                    </p>

                    <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#0C3028] sm:text-2xl">
                      重視安全，堅持專業
                    </h2>

                  </div>

                </div>

                <p className="mt-6 text-[15px] leading-[1.95] text-[#64736B]">
                  寶的寶將產品安全、品質管理與專業服務
                  視為長期發展的重要原則。
                  我們致力於提供清楚的產品資訊、
                  操作指引及相關技術支援，
                  協助客戶建立適當的設備使用與管理方式。
                </p>

                <div className="mt-7 flex flex-wrap gap-3">

                  <Link
                    href="/customer-service"
                    className="
                      inline-flex items-center gap-4
                      rounded-sm bg-[#0C3028]
                      px-5 py-3 text-sm font-semibold
                      text-white transition-colors
                      hover:bg-[#245344]
                    "
                  >
                    客戶服務與技術支援

                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className="h-4 w-4"
                    />

                  </Link>

                  <Link
                    href="/disclaimer"
                    className="
                      inline-flex items-center gap-4
                      rounded-sm border border-[#0C3028]
                      px-5 py-3 text-sm font-medium
                      text-[#0C3028] transition-colors
                      hover:bg-[#DCE8E1]
                    "
                  >
                    查看免責聲明
                  </Link>

                </div>

              </div>

              {/* Company Information */}

              <div className="mt-10 border-t border-[#E1E8E3] pt-7">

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
                    h-4 w-4 transition-transform
                    duration-200 group-hover:-translate-x-1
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
