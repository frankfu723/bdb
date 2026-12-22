
import Link from 'next/link';
import type { Metadata } from 'next';

import {
  DocumentTextIcon,
  ArrowUpRightIcon,
  InformationCircleIcon,
} from '@heroicons/react/24/outline';

// ==================================================
// SEO METADATA
// ==================================================

export const metadata: Metadata = {
  title: '醫學文獻｜BDB International 寶的寶',
  description:
    '寶的寶 BDB International 醫學文獻專區，整理高壓氧相關學術研究、臨床試驗及公開文獻，提供氧氣科學與相關技術的知識參考。',
};

// ==================================================
// TYPES
// ==================================================

type Paper = {
  title: string;
  originalTitle: string;
  authors: string;
  journal: string;
  year: number;
  category: string;
  studyType: string;
  description: string;
  doi: string;
  url: string;
};

// ==================================================
// RESEARCH PAPERS
// ==================================================

const PAPERS: Paper[] = [
  {
    title: '高海拔環境下的慢性失眠與高壓氧治療研究',
    originalTitle:
      'Hyperbaric oxygen treatment for chronic insomnia at high altitude: A prospective, randomized, open-label, parallel-group trial',
    authors: 'Sun B., He J., Chen H., et al.',
    journal: 'Travel Medicine and Infectious Disease',
    year: 2025,
    category: '睡眠研究',
    studyType: '隨機開放標籤試驗',
    description:
      '以高海拔地區慢性失眠患者為研究對象，探討高壓氧介入與睡眠品質、失眠程度之間的關係。',
    doi: '10.1016/j.tmaid.2025.102834',
    url: 'https://doi.org/10.1016/j.tmaid.2025.102834',
  },
  {
    title: '長新冠相關症狀與神經認知功能研究',
    originalTitle:
      'Hyperbaric oxygen therapy improves neurocognitive functions and symptoms of post-COVID condition: randomized controlled trial',
    authors: 'Zilberman-Itskovich S., Catalogna M., Sasson E., et al.',
    journal: 'Scientific Reports',
    year: 2022,
    category: '神經認知',
    studyType: '隨機對照試驗',
    description:
      '探討高壓氧治療在新冠感染後持續性症狀中的應用，以及神經認知功能與相關症狀的變化。',
    doi: '10.1038/s41598-022-15565-0',
    url: 'https://doi.org/10.1038/s41598-022-15565-0',
  },
  {
    title: '高壓氧治療與組織再生機制',
    originalTitle:
      'Hyperbaric Oxygen Therapy and Tissue Regeneration: A Literature Survey',
    authors:
      'Lindenmann J., Kamolz L., Graier W., Smolle J., Smolle-Juettner F.',
    journal: 'Biomedicines',
    year: 2022,
    category: '組織修復',
    studyType: '文獻回顧',
    description:
      '整理高壓氧與組織再生相關研究，探討細胞訊號、生理反應及組織修復可能涉及的作用機制。',
    doi: '10.3390/biomedicines10123145',
    url: 'https://doi.org/10.3390/biomedicines10123145',
  },
  {
    title: '高壓氧與阿茲海默症及輕度認知障礙研究',
    originalTitle:
      "Hyperbaric oxygen ameliorates cognitive impairment in patients with Alzheimer's disease and amnestic mild cognitive impairment",
    authors: 'Chen J., Zhang F., Zhao L., et al.',
    journal:
      "Alzheimer's & Dementia: Translational Research & Clinical Interventions",
    year: 2020,
    category: '認知功能',
    studyType: '臨床研究',
    description:
      '探討高壓氧介入與阿茲海默症及失憶型輕度認知障礙患者的認知功能變化。',
    doi: '10.1002/trc2.12030',
    url: 'https://doi.org/10.1002/trc2.12030',
  },
  {
    title: '高壓氧與腦中風後神經可塑性研究',
    originalTitle:
      'Hyperbaric Oxygen Induces Late Neuroplasticity in Post Stroke Patients - Randomized, Prospective Trial',
    authors: 'Efrati S., Fishlev G., Bechor Y., et al.',
    journal: 'PLOS ONE',
    year: 2013,
    category: '神經可塑性',
    studyType: '隨機前瞻性試驗',
    description:
      '針對具有慢性神經功能缺損的中風患者，研究高壓氧介入與神經功能及神經可塑性之間的關係。',
    doi: '10.1371/journal.pone.0053716',
    url: 'https://doi.org/10.1371/journal.pone.0053716',
  },
  {
    title: '高壓氧治療與慢性傷口之文獻回顧',
    originalTitle:
      'The use of hyperbaric oxygen therapy to treat chronic wounds: A review',
    authors: 'Thackham J., McElwain D., Long R.',
    journal: 'Wound Repair and Regeneration',
    year: 2008,
    category: '傷口修復',
    studyType: '文獻回顧',
    description:
      '回顧高壓氧治療於慢性傷口照護中的相關研究，整理氧氣供應、組織修復與臨床應用的研究背景。',
    doi: '10.1111/j.1524-475X.2008.00372.x',
    url: 'https://doi.org/10.1111/j.1524-475X.2008.00372.x',
  },
];

// ==================================================
// SHARED STYLES
// ==================================================

const CONTAINER =
  'mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12';

// ==================================================
// PAPER CARD
// ==================================================

function PaperCard({
  paper,
  index,
}: {
  paper: Paper;
  index: number;
}) {
  return (
    <article
      className="
        group relative flex h-full min-w-0
        flex-col rounded-md
        border border-[#DCE5DF]
        bg-white p-6
        transition-all duration-300
        hover:-translate-y-1
        hover:border-[#91B6A7]
        hover:shadow-[0_8px_30px_rgba(12,48,40,0.06)]
        motion-reduce:transform-none
        motion-reduce:transition-none
        sm:p-8
      "
    >

      {/* ==========================================
          CARD HEADER
      ========================================== */}

      <div className="flex items-center justify-between gap-4">

        <div className="flex flex-wrap items-center gap-2">

          <span
            className="
              inline-flex items-center gap-2
              whitespace-nowrap rounded-sm
              bg-[#EDF3EF] px-3 py-2
              text-[13px] font-medium
              text-[#557D6C]
            "
          >

            <span
              aria-hidden="true"
              className="
                h-1.5 w-1.5 shrink-0
                rounded-full bg-[#557D6C]
              "
            />

            {paper.category}

          </span>

          <span
            className="
              whitespace-nowrap
              text-[13px] font-medium
              tabular-nums text-[#64736B]
            "
          >
            {paper.year}
          </span>

        </div>

        <span
          className="
            shrink-0 text-xs font-medium
            tabular-nums tracking-wider
            text-[#87978E]
          "
        >
          / {String(index + 1).padStart(2, '0')}
        </span>

      </div>

      {/* ==========================================
          RESEARCH TYPE
      ========================================== */}

      <div className="mt-7 flex items-center gap-3">

        <DocumentTextIcon
          aria-hidden="true"
          className="h-5 w-5 shrink-0 text-[#557D6C]"
        />

        <span className="text-[13px] font-medium text-[#557D6C]">
          {paper.studyType}
        </span>

      </div>

      {/* ==========================================
          PAPER TITLE
      ========================================== */}

      <h3
        className="
          mt-4 text-[22px] font-semibold
          leading-[1.6] tracking-tight
          text-[#0C3028]
          sm:text-[23px]
        "
      >
        {paper.title}
      </h3>

      <p
        lang="en"
        className="
          mt-3 break-words
          text-[13px] leading-[1.8]
          text-[#71867A]
        "
      >
        {paper.originalTitle}
      </p>

      {/* ==========================================
          RESEARCH DESCRIPTION
      ========================================== */}

      <p
        className="
          mt-5 flex-1 text-[15px]
          leading-[1.9] text-[#64736B]
        "
      >
        {paper.description}
      </p>

      {/* ==========================================
          PUBLICATION INFORMATION
      ========================================== */}

      <div
        className="
          mt-6 space-y-3 rounded-sm
          border border-[#E5EBE6]
          bg-[#F8FAF8] p-4 sm:p-5
        "
      >

        {/* Authors */}

        <div className="flex items-start gap-3">

          <span
            className="
              w-10 shrink-0 pt-0.5
              text-[12px] font-medium
              text-[#71867A]
            "
          >
            作者
          </span>

          <p
            className="
              min-w-0 break-words
              text-[13px] leading-[1.8]
              text-[#33443D]
            "
          >
            {paper.authors}
          </p>

        </div>

        {/* Journal */}

        <div className="flex items-start gap-3">

          <span
            className="
              w-10 shrink-0 pt-0.5
              text-[12px] font-medium
              text-[#71867A]
            "
          >
            期刊
          </span>

          <p
            lang="en"
            className="
              min-w-0 break-words
              text-[13px] font-medium
              leading-[1.8] text-[#33443D]
            "
          >
            {paper.journal}
          </p>

        </div>

        {/* DOI */}

        <div className="flex items-start gap-3">

          <span
            className="
              w-10 shrink-0 pt-0.5
              text-[12px] font-medium
              text-[#71867A]
            "
          >
            DOI
          </span>

          <p
            className="
              min-w-0 break-all
              text-[12px] leading-[1.8]
              text-[#64736B]
            "
          >
            {paper.doi}
          </p>

        </div>

      </div>

      {/* ==========================================
          CARD FOOTER
      ========================================== */}

      <div
        className="
          mt-6 flex items-center
          justify-between gap-4
          border-t border-[#E1E8E3]
          pt-5
        "
      >

        <span className="text-sm font-semibold text-[#0C3028]">
          閱讀原始文獻
        </span>

        <ArrowUpRightIcon
          aria-hidden="true"
          className="
            h-[18px] w-[18px] shrink-0
            text-[#557D6C]
            transition-transform duration-200
            group-hover:-translate-y-0.5
            group-hover:translate-x-0.5
            motion-reduce:transition-none
          "
        />

      </div>

      {/* Entire Card Clickable */}

      <a
        href={paper.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`閱讀原始文獻：${paper.title}（另開視窗）`}
        className="
          absolute inset-0 z-10
          cursor-pointer rounded-md
          focus-visible:outline
          focus-visible:outline-2
          focus-visible:outline-offset-[-3px]
          focus-visible:outline-[#557D6C]
        "
      />

    </article>
  );
}

// ==================================================
// PAPERS PAGE
// ==================================================

export default function PapersPage() {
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
              醫學文獻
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
                Knowledge &amp; Resources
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
              醫學文獻
            </h1>

            <p
              className="
                mt-4 text-sm font-medium
                tracking-[0.08em]
                text-[#557D6C] sm:text-base
              "
            >
              Medical Literature &amp; Research
            </p>

            <p
              className="
                mt-7 max-w-3xl text-base
                leading-[1.95] text-[#64736B]
                sm:text-[18px]
              "
            >
              彙整國際學術期刊及公開研究文獻，
              從氧氣科學、組織修復、神經認知與睡眠研究等方向，
              提供理解高壓氧相關研究的知識參考。
            </p>

          </div>

          {/* Library Information */}

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">

            <div className="flex items-center gap-2.5">

              <DocumentTextIcon
                aria-hidden="true"
                className="h-5 w-5 text-[#557D6C]"
              />

              <span className="text-sm font-medium text-[#0C3028]">
                {PAPERS.length} 篇精選文獻
              </span>

            </div>

          </div>

        </div>

      </section>

      {/* ==================================================
          02. EDUCATIONAL NOTICE
      ================================================== */}

      <section className="bg-white">

        <div className={`${CONTAINER} pt-10 sm:pt-14`}>

          <div
            className="
              flex items-start gap-4
              rounded-md border border-[#E1E8E3]
              bg-[#F8FAF8] p-5
              sm:gap-5 sm:p-7
            "
          >

            <InformationCircleIcon
              aria-hidden="true"
              className="
                mt-0.5 h-6 w-6 shrink-0
                text-[#557D6C]
              "
            />

            <div className="min-w-0">

              <h2 className="text-base font-semibold text-[#0C3028]">
                學術與衛教資訊說明
              </h2>

              <div
                className="
                  mt-3 space-y-3 text-[14px]
                  leading-[1.95] text-[#64736B]
                  sm:text-[15px]
                "
              >

                <p>
                  本專區整理公開發表之學術研究，
                  旨在協助讀者了解高壓氧相關科學原理、
                  研究方法與臨床研究背景，
                  不作為醫療診斷或治療建議。
                </p>

                <p>
                  不同研究的設備規格、氧氣濃度、運行壓力、
                  受試對象及研究條件可能有所差異。
                  相關研究結果不得直接視為本公司產品之功能、
                  適應症或療效證明。
                </p>

                <p>
                  如涉及疾病、健康狀況或醫療處置，
                  請諮詢合格醫師或相關專業醫療人員。
                </p>

              </div>

              <Link
                href="/disclaimer"
                className="
                  group mt-5 inline-flex items-center
                  gap-2 text-[13px] font-medium
                  text-[#557D6C]
                  transition-colors hover:text-[#0C3028]
                "
              >
                查看完整免責聲明

                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0"
                />

              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* ==================================================
          03. RESEARCH LIBRARY
      ================================================== */}

      <section
        id="research-library"
        className="scroll-mt-28 bg-white py-14 sm:py-20 lg:py-24"
      >

        <div className={CONTAINER}>

          {/* Section Heading */}

          <div
            className="
              flex flex-col justify-between
              gap-5 border-b border-[#DCE5DF]
              pb-7 sm:flex-row sm:items-end
            "
          >

            <div className="max-w-3xl">

              <div className="flex items-center gap-3">

                <span
                  aria-hidden="true"
                  className="h-px w-7 shrink-0 bg-[#557D6C]"
                />

                <p
                  className="
                    text-[11px] font-semibold
                    uppercase tracking-[0.2em]
                    text-[#557D6C] sm:text-xs
                  "
                >
                  Selected Research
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
                精選學術文獻
              </h2>

              <p
                className="
                  mt-5 text-base leading-[1.95]
                  text-[#64736B] sm:text-[17px]
                "
              >
                依發表年份排列，提供研究主題、作者、
                期刊資訊及原始文獻連結。
              </p>

            </div>

            {/* Paper Count */}

            <div className="shrink-0">

              <span
                className="
                  inline-flex items-center gap-2
                  rounded-sm border border-[#DCE5DF]
                  bg-[#F8FAF8] px-3 py-2
                  text-[13px] font-medium
                  text-[#557D6C]
                "
              >

                <DocumentTextIcon
                  aria-hidden="true"
                  className="h-4 w-4"
                />

                {PAPERS.length} 篇文獻

              </span>

            </div>

          </div>

          {/* Research Grid */}

          <div
            className="
              mt-10 grid grid-cols-1
              items-stretch gap-6
              lg:mt-12 lg:grid-cols-2
              lg:gap-8
            "
          >

            {PAPERS.map((paper, index) => (
              <PaperCard
                key={paper.doi}
                paper={paper}
                index={index}
              />
            ))}

          </div>

          {/* Research Note */}

          <p
            className="
              mt-8 text-[13px] leading-[1.9]
              text-[#64736B]
            "
          >
            註：文獻標題之中文內容為研究主題摘要，
            正式研究名稱、研究方法及結論以原始出版文獻為準。
            部分文獻全文可能需要透過出版社或學術機構取得。
          </p>

        </div>

      </section>

      {/* ==================================================
          04. EXPLORE MORE RESOURCES
      ================================================== */}

      <section className="border-t border-[#E1E8E3] bg-[#F1F5F2]">

        <div className={`${CONTAINER} py-14 sm:py-16 lg:py-20`}>

          <div
            className="
              flex flex-col items-start
              justify-between gap-8
              lg:flex-row lg:items-center
            "
          >

            <div className="max-w-2xl">

              <div className="flex items-center gap-3">

                <span
                  aria-hidden="true"
                  className="h-px w-7 shrink-0 bg-[#557D6C]"
                />

                <p
                  className="
                    text-[11px] font-semibold
                    uppercase tracking-[0.2em]
                    text-[#557D6C]
                  "
                >
                  Explore More
                </p>

              </div>

              <h2
                className="
                  mt-5 text-[28px] font-semibold
                  leading-[1.4] tracking-tight
                  text-[#0C3028] sm:text-[34px]
                "
              >
                探索更多氧艙相關知識
              </h2>

              <p
                className="
                  mt-4 text-[15px] leading-[1.95]
                  text-[#64736B] sm:text-base
                "
              >
                除學術研究外，亦可透過科普影音與客戶服務中心，
                了解氧艙原理、產品資訊及使用注意事項。
              </p>

            </div>

            <div className="flex flex-wrap gap-3 lg:shrink-0">

              <Link
                href="/resources/videos"
                className="
                  group inline-flex items-center
                  justify-center gap-5
                  whitespace-nowrap rounded-sm
                  bg-[#0C3028] px-6 py-3.5
                  text-[15px] font-semibold
                  text-white transition-colors
                  hover:bg-[#245344]
                "
              >

                科普影音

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

              </Link>

              <Link
                href="/customer-service"
                className="
                  inline-flex items-center
                  justify-center gap-5
                  whitespace-nowrap rounded-sm
                  border border-[#0C3028]
                  px-6 py-3.5
                  text-[15px] font-medium
                  text-[#0C3028]
                  transition-colors
                  hover:bg-[#DCE8E1]
                "
              >

                客戶服務

              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
