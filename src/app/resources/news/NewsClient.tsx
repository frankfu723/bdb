'use client';

import {
  RESOURCE_AVAILABILITY,
} from '@/data/regional/resources';

import { useState } from 'react';
import Link from 'next/link';

import {
  NewspaperIcon,
  PlayCircleIcon,
  ArrowUpRightIcon,
  InformationCircleIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/outline';

// ==================================================
// TYPES
// ==================================================

type Category =
  | '醫療與健康'
  | '運動與恢復'
  | '健康管理';

type NewsItem = {
  title: string;
  source: string;
  category: Category;
  type: 'article' | 'video';
  url: string;
};

// ==================================================
// NEWS DATA
// ==================================================

const NEWS_LIST: NewsItem[] = [
  {
    title: '醫療科技再升級！錢薇娟、江宏傑力挺「預防醫學」',
    source: 'Yahoo 奇摩新聞',
    category: '健康管理',
    type: 'article',
    url: 'https://tw.news.yahoo.com/%E9%86%AB%E7%99%82%E7%A7%91%E6%8A%80%E5%86%8D%E5%8D%87%E7%B4%9A-%E9%8C%A2%E8%96%87%E5%A8%9F-%E6%B1%9F%E5%AE%8F%E5%82%91%E5%8A%9B%E6%8C%BA-%E9%A0%90%E9%98%B2%E9%86%AB%E5%AD%B8-101618751.html',
  },
  {
    title: '女力「逆天」發威！頂尖「逆齡」抗老技術，讓女人連年齡也能自己做主',
    source: '商業周刊',
    category: '健康管理',
    type: 'article',
    url: 'https://www.businessweekly.com.tw/style/indep/1004282',
  },
  {
    title: '腦中風、腦霧、突發性失聰⋯都適用？吸純氧就能抗老回春？高壓氧治療解密',
    source: '今周刊',
    category: '醫療與健康',
    type: 'article',
    url: 'https://www.businesstoday.com.tw/article/category/183029/post/202401240048/',
  },
  {
    title: '確診後腦霧好不了，高壓氧治療協助改善',
    source: '自由健康網',
    category: '醫療與健康',
    type: 'article',
    url: 'https://health.ltn.com.tw/article/breakingnews/4305390',
  },
  {
    title: '中風後只能歪嘴坐輪椅嗎？可以在缺氧的腦內打「高壓氧」治療',
    source: 'Heho 健康',
    category: '醫療與健康',
    type: 'article',
    url: 'https://heho.com.tw/archives/26901',
  },
  {
    title: '高壓氧能治療「慢性傷口」嗎？什麼情況使用、治療狀況一次明白',
    source: 'Heho 健康',
    category: '醫療與健康',
    type: 'article',
    url: 'https://heho.com.tw/archives/213369',
  },
  {
    title: '物理治療師腦出血左癱，高壓氧治療讓他可以「讚」起來',
    source: 'Heho 健康',
    category: '醫療與健康',
    type: 'article',
    url: 'https://heho.com.tw/archives/236313',
  },
  {
    title: 'C 羅花 55 萬台幣購入高科技治療艙！為膝蓋舊疾砸錢、友人爆料：全是為了賽場上最佳體態！',
    source: 'JUKSY',
    category: '運動與恢復',
    type: 'article',
    url: 'https://www.juksy.com/article/113233',
  },
  {
    title: '高壓氧治療手，意外戒掉菸癮',
    source: '華視新聞',
    category: '醫療與健康',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=RecVbQAL1T4&list=PLAXce9Vv6F9IBq__Kc-ltLLFqnsTGM_WP',
  },
  {
    title: '傷口潰爛 20 年，高壓氧治療助痊癒',
    source: '健康 2.0',
    category: '醫療與健康',
    type: 'article',
    url: 'https://health.tvbs.com.tw/medical/310138',
  },
  {
    title: '缺氧易衰老？淺談高壓氧',
    source: '健康醫療網',
    category: '健康管理',
    type: 'article',
    url: 'https://www.healthnews.com.tw/article/35416',
  },
  {
    title: '高壓氧（HBOT）與認知障礙症、腦退化症及阿茲海默症相關探討',
    source: 'Dr. SAM 心理教室',
    category: '醫療與健康',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=EsZtmpFDk5A&ab_channel=Dr.SamBrain%26Psychology%E5%A4%A7%E8%85%A6%E5%8F%8A%E5%BF%83%E7%90%86%E6%95%99%E5%AE%A4',
  },
  {
    title: '靠高壓氧逆轉失智症，減緩「老番顛」症頭',
    source: '健康醫療網',
    category: '醫療與健康',
    type: 'article',
    url: 'https://www.healthnews.com.tw/article/54880',
  },
  {
    title: '研究：高壓氧減少腦部致病斑塊，有助減緩、逆轉失智症',
    source: '自由時報',
    category: '醫療與健康',
    type: 'article',
    url: 'https://news.ltn.com.tw/news/world/breakingnews/3668125',
  },
  {
    title: '高壓氧吸 3 個月，細胞年輕 25 歲！科學家首次在人體試驗中「逆轉衰老」',
    source: 'Heho 健康',
    category: '健康管理',
    type: 'article',
    url: 'https://heho.com.tw/archives/148869',
  },
  {
    title: '名人瘋高壓氧、光療，抗老回春',
    source: '台視樂活',
    category: '健康管理',
    type: 'article',
    url: 'https://www.ttv.com.tw/lohas/view/27814/554',
  },
  {
    title: '新冠後遺症「腦霧」增多，醫師：高壓氧治療協助舒緩',
    source: 'TVBS 新聞',
    category: '醫療與健康',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=rg5MYX5bQ58&t=2s&ab_channel=TVBSNEWS',
  },
  {
    title: '詹姆士高壓氧艙內自拍，網友：要變身超級賽亞人了嗎？',
    source: 'Yahoo 奇摩運動',
    category: '運動與恢復',
    type: 'article',
    url: 'https://tw.stock.yahoo.com/news/%E8%A9%B9%E5%A7%86%E5%A3%AB%E9%AB%98%E5%A3%93%E6%B0%A7%E8%89%99%E5%85%A7%E8%87%AA%E6%8B%8D-%E7%B6%B2%E5%8F%8B%EF%BC%9A%E8%A6%81%E8%AE%8A%E8%BA%AB%E8%B6%85%E7%B4%9A%E8%B3%BD%E4%BA%9E%E4%BA%BA%E4%BA%86-022553934.html',
  },
  {
    title: '長新冠疲倦、失眠怎麼辦？高壓氧成治療新解方之一',
    source: 'Heho 健康',
    category: '醫療與健康',
    type: 'article',
    url: 'https://heho.com.tw/archives/247400',
  },
];

// ==================================================
// FILTERS
// ==================================================

const FILTERS = [
  '全部報導',
  '醫療與健康',
  '運動與恢復',
  '健康管理',
  '影音報導',
] as const;

type Filter = (typeof FILTERS)[number];

// ==================================================
// SHARED STYLES
// ==================================================

const CONTAINER =
  'mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12';

// ==================================================
// NEWS CARD
// ==================================================

function NewsCard({
  news,
  index,
}: {
  news: NewsItem;
  index: number;
}) {
  const Icon =
    news.type === 'video'
      ? PlayCircleIcon
      : NewspaperIcon;

  return (
    <article className="min-w-0">

      <a
        href={news.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${news.title}（另開視窗）`}
        className="
          group grid min-w-0
          grid-cols-[auto_minmax(0,1fr)_auto]
          items-center gap-4
          border-b border-[#E1E8E3]
          px-3 py-6
          transition-colors duration-200
          hover:bg-[#F5F8F6]
          focus-visible:outline
          focus-visible:outline-2
          focus-visible:outline-[#557D6C]
          sm:gap-6 sm:px-6 sm:py-8
          lg:grid-cols-[56px_140px_minmax(0,1fr)_auto]
          lg:gap-8
        "
      >

        {/* ==========================================
            INDEX — DESKTOP
        ========================================== */}

        <div
          className="
            hidden text-[13px]
            font-medium tabular-nums
            tracking-wider text-[#87978E]
            lg:block
          "
        >
          / {String(index + 1).padStart(2, '0')}
        </div>

        {/* ==========================================
            MEDIA SOURCE
        ========================================== */}

        <div className="flex min-w-0 items-center gap-3">

          <div
            className="
              flex h-11 w-11 shrink-0
              items-center justify-center
              rounded-md border border-[#DCE5DF]
              bg-[#F1F5F2]
              text-[#557D6C]
              transition-colors duration-200
              group-hover:border-[#0C3028]
              group-hover:bg-[#0C3028]
              group-hover:text-white
              sm:h-12 sm:w-12
            "
          >
            <Icon
              aria-hidden="true"
              className="h-5 w-5 sm:h-6 sm:w-6"
            />
          </div>

          <div className="hidden min-w-0 lg:block">

            <p className="break-words text-[13px] font-semibold leading-relaxed text-[#0C3028]">
              {news.source}
            </p>

            <p className="mt-1.5 text-[11px] text-[#64736B]">
              {news.type === 'video'
                ? '影音報導'
                : '媒體文章'}
            </p>

          </div>

        </div>

        {/* ==========================================
            NEWS CONTENT
        ========================================== */}

        <div className="min-w-0">

          {/* Category & Mobile Source */}

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">

            <span
              className="
                inline-flex items-center gap-1.5
                whitespace-nowrap rounded-sm
                bg-[#EDF3EF] px-2.5 py-1.5
                text-[11px] font-medium
                text-[#557D6C]
                sm:text-xs
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-1.5 w-1.5 shrink-0
                  rounded-full bg-[#557D6C]
                "
              />

              {news.category}
            </span>

            <span
              className="
                text-[12px] font-medium
                text-[#64736B] lg:hidden
              "
            >
              {news.source}
            </span>

            {news.type === 'video' && (
              <span
                className="
                  whitespace-nowrap
                  text-[11px] font-medium
                  text-[#71867A]
                "
              >
                VIDEO
              </span>
            )}

          </div>

          {/* News Title */}

          <h3
            className="
              mt-3 break-words
              text-[16px] font-medium
              leading-[1.75]
              tracking-tight text-[#0C3028]
              transition-colors duration-200
              group-hover:text-[#557D6C]
              sm:text-[18px] lg:text-[20px]
            "
          >
            {news.title}
          </h3>

        </div>

        {/* ==========================================
            EXTERNAL LINK
        ========================================== */}

        <div className="flex shrink-0 items-center gap-3">

          <span
            className="
              hidden whitespace-nowrap
              text-[13px] font-medium
              text-[#557D6C] xl:inline
            "
          >
            {news.type === 'video'
              ? '觀看影片'
              : '閱讀報導'}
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

      </a>

    </article>
  );
}

// ==================================================
// NEWS PAGE
// ==================================================

export default function NewsPage() {
  const [activeFilter, setActiveFilter] =
    useState<Filter>('全部報導');

  function getFilteredNews(filter: Filter) {
    if (filter === '全部報導') {
      return NEWS_LIST;
    }

    if (filter === '影音報導') {
      return NEWS_LIST.filter(
        (news) => news.type === 'video'
      );
    }

    return NEWS_LIST.filter(
      (news) => news.category === filter
    );
  }

  const filteredNews = getFilteredNews(activeFilter);

  const sourceCount = new Set(
    NEWS_LIST.map((news) => news.source)
  ).size;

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
              新聞報導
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
              新聞報導
            </h1>

            <p
              className="
                mt-4 text-sm font-medium
                tracking-[0.08em]
                text-[#557D6C] sm:text-base
              "
            >
              Media &amp; Insights
            </p>

            <p
              className="
                mt-7 max-w-3xl text-base
                leading-[1.95] text-[#64736B]
                sm:text-[18px]
              "
            >
              彙整國內外媒體關於高壓氧、氧氣科技、
              運動恢復與健康管理的相關報導，
              透過多元觀點了解氧艙技術及其應用背景。
            </p>

          </div>

          {/* Collection Information */}

          <div
            className="
              mt-10 flex flex-wrap items-center
              gap-x-8 gap-y-4
            "
          >

            <div className="flex items-center gap-2.5">

              <NewspaperIcon
                aria-hidden="true"
                className="h-5 w-5 text-[#557D6C]"
              />

              <span className="text-sm font-medium text-[#0C3028]">
                {NEWS_LIST.length} 則精選報導
              </span>

            </div>

          </div>

        </div>

      </section>

      {/* ==================================================
          02. MEDIA NOTICE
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
                媒體資訊說明
              </h2>

              <div
                className="
                  mt-3 space-y-3
                  text-[14px] leading-[1.95]
                  text-[#64736B]
                  sm:text-[15px]
                "
              >

                <p>
                  本專區彙整第三方媒體及影音平台之公開內容，
                  僅供一般知識、產業資訊及相關議題參考。
                  報導內容及觀點由原始發布者負責。
                </p>

                <p>
                  部分報導涉及醫療高壓氧治療、個別臨床案例
                  或尚待進一步驗證的研究結果，
                  並不代表本公司產品具備相同功能、適應症或療效，
                  亦不構成醫療建議。
                </p>

              </div>

              <Link
                href="/disclaimer"
                className="
                  mt-5 inline-flex items-center
                  gap-2 text-[13px] font-medium
                  text-[#557D6C]
                  transition-colors
                  hover:text-[#0C3028]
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
          03. MEDIA LIBRARY
      ================================================== */}

      <section
        id="media-library"
        className="scroll-mt-28 bg-white py-14 sm:py-20 lg:py-24"
      >

        <div className={CONTAINER}>

          {/* Section Heading */}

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
                Selected Media Coverage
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
              精選媒體報導
            </h2>

            <p
              className="
                mt-5 text-base leading-[1.95]
                text-[#64736B] sm:text-[17px]
              "
            >
              依照您感興趣的主題，
              探索相關媒體文章及影音報導。
            </p>

          </div>

          {/* ==========================================
              CATEGORY FILTERS
          ========================================== */}

          <div
            className="
              mt-9 flex flex-wrap items-center
              gap-2.5 border-b border-[#DCE5DF]
              pb-6 sm:mt-10 sm:gap-3
            "
            role="group"
            aria-label="報導分類篩選"
          >

            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              const count = getFilteredNews(filter).length;

              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`
                    inline-flex items-center
                    gap-2.5 whitespace-nowrap
                    rounded-sm border
                    px-4 py-2.5
                    text-[13px] font-medium
                    transition-colors duration-200
                    focus-visible:outline
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-[#557D6C]
                    sm:px-5 sm:py-3 sm:text-sm
                    ${
                      isActive
                        ? 'border-[#0C3028] bg-[#0C3028] text-white'
                        : 'border-[#DCE5DF] bg-white text-[#64736B] hover:border-[#91B6A7] hover:bg-[#F1F5F2] hover:text-[#0C3028]'
                    }
                  `}
                >

                  {filter}

                  <span
                    className={`
                      text-[11px] tabular-nums
                      ${
                        isActive
                          ? 'text-[#C5D8D0]'
                          : 'text-[#87978E]'
                      }
                    `}
                  >
                    {count}
                  </span>

                </button>
              );
            })}

          </div>

          {/* ==========================================
              RESULTS HEADER
          ========================================== */}

          <div
            className="
              flex items-center justify-between
              gap-4 py-5
            "
          >

            <p
              aria-live="polite"
              className="text-[13px] text-[#64736B] sm:text-sm"
            >
              顯示{' '}
              <strong className="font-semibold text-[#0C3028]">
                {filteredNews.length}
              </strong>
              {' '}則相關報導
            </p>

            <span
              className="
                hidden text-[11px]
                font-medium uppercase
                tracking-[0.14em]
                text-[#87978E] sm:block
              "
            >
              External Media Sources
            </span>

          </div>

          {/* ==========================================
              NEWS LIST HEADER — DESKTOP
          ========================================== */}

          <div
            className="
              hidden grid-cols-[56px_140px_minmax(0,1fr)_auto]
              items-center gap-8
              border-y border-[#DCE5DF]
              bg-[#F1F5F2] px-6 py-4
              text-[12px] font-semibold
              tracking-wide text-[#557D6C]
              lg:grid
            "
          >

            <span>編號</span>

            <span>媒體來源</span>

            <span>報導內容</span>

            <span className="text-right">
              原始連結
            </span>

          </div>

          {/* ==========================================
              NEWS LIST
          ========================================== */}

          <div className="border-t border-[#DCE5DF] lg:border-t-0">

            {filteredNews.map((news, index) => (
              <NewsCard
                key={news.url}
                news={news}
                index={index}
              />
            ))}

          </div>

          {/* ==========================================
              NEWS FOOTNOTE
          ========================================== */}

          <p
            className="
              mt-8 text-[13px] leading-[1.95]
              text-[#64736B]
            "
          >
            註：點擊報導將於新分頁開啟原始媒體網站或影音平台。
            部分標題經標點或文字整理，
            完整內容及發布資訊以原始來源為準。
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
                    text-[#557D6C] sm:text-xs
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
                從媒體報導到科學研究
              </h2>

              <p
                className="
                  mt-4 text-[15px] leading-[1.95]
                  text-[#64736B] sm:text-base
                "
              >
                除媒體資訊外，您也可以透過學術文獻及科普影音，
                進一步認識氧氣科學、相關研究與氧艙應用概念。
              </p>

            </div>

            {/* CTA Buttons */}

            <div className="flex flex-wrap gap-3 lg:shrink-0">

              <Link
                href="/resources/papers"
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

                醫學文獻

                <ArrowRightIcon
                  aria-hidden="true"
                  className="
                    h-4 w-4 shrink-0
                    transition-transform duration-200
                    group-hover:translate-x-1
                    motion-reduce:transition-none
                  "
                />

              </Link>

              {RESOURCE_AVAILABILITY.videos && (
              <Link
                href="/resources/videos"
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

                科普影音

                <PlayCircleIcon
                  aria-hidden="true"
                  className="h-[18px] w-[18px] shrink-0"
                />

              </Link>
            )}

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
