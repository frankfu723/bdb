'use client';

import { useState } from 'react';

import {
  ArrowUpRightIcon,
  NewspaperIcon,
  PlayCircleIcon,
} from '@heroicons/react/24/outline';

import { NEWS_LIST } from '@/data/regional/resources/news';

import ResourceHeader, {
  ResourceNotice,
  RESOURCE_CONTAINER,
} from '@/components/resources/ResourceHeader';

const FILTERS = [
  '全部報導',
  '醫療與健康',
  '運動與恢復',
  '健康管理',
  '影音報導',
] as const;

type Filter = (typeof FILTERS)[number];

export default function NewsClient() {
  const [filter, setFilter] = useState<Filter>('全部報導');
  const [query, setQuery] = useState('');

  const results = NEWS_LIST.filter((item) => {
    const categoryMatch =
      filter === '全部報導' ||
      (filter === '影音報導'
        ? item.type === 'video'
        : item.category === filter);

    const text = [
      item.title,
      item.displayTitle,
      item.source,
      item.category,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return categoryMatch && text.includes(query.trim().toLowerCase());
  });

  return (
    <div className="w-full bg-white font-sans">

      <ResourceHeader
        current="news"
        title="新聞報導"
        description="彙整第三方媒體對氧氣科技、醫療研究及健康管理相關議題的公開報導。"
      />

      <section className={`${RESOURCE_CONTAINER} py-8 sm:py-12`}>

        <ResourceNotice title="媒體資訊說明">

          <p>
            本專區為第三方公開媒體資訊整理，報導內容及觀點以原始發布者為準。
          </p>

          <p>
            醫療高壓氧研究、個別案例與本公司設備的使用條件可能不同，
            不代表本公司產品具有相同功效或適應症。
          </p>

        </ResourceNotice>

        <input
          type="search"
          value={query}
          aria-label="搜尋報導"
          placeholder="搜尋主題、媒體來源或關鍵字"
          onChange={(event) => setQuery(event.target.value)}
          className="
            mt-7 w-full rounded-lg border border-[#DCE5DF]
            px-4 py-3.5 text-sm outline-none
            focus:border-[#557D6C]
          "
        />

        <div
          role="group"
          aria-label="報導分類"
          className="mt-4 flex flex-wrap gap-2"
        >

          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={`
                rounded-lg border px-4 py-2.5 text-sm
                ${
                  filter === item
                    ? 'border-[#0C3028] bg-[#0C3028] text-white'
                    : 'border-[#DCE5DF] bg-white text-[#64736B]'
                }
              `}
            >
              {item}
            </button>
          ))}

        </div>

        <p aria-live="polite" className="mt-5 text-sm text-[#64736B]">
          共 {results.length} 則相關報導
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">

          {results.map((news) => {
            const Icon = news.type === 'video'
              ? PlayCircleIcon
              : NewspaperIcon;

            return (
              <article key={news.url} className="min-w-0">

                <a
                  href={news.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    group flex h-full items-start
                    gap-4 rounded-xl border border-[#DCE5DF]
                    bg-white p-5 transition-colors
                    hover:border-[#8CA99A] hover:bg-[#F5F7F5]
                  "
                >

                  <div className="
                    flex h-11 w-11 shrink-0 items-center justify-center
                    rounded-lg bg-[#E5EEE9] text-[#557D6C]
                  ">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="text-xs font-medium text-[#557D6C]">
                      {news.source} · {news.category}
                    </p>

                    <h2 className="
                      mt-2 text-base font-semibold
                      leading-7 text-[#0C3028]
                    ">
                      {news.displayTitle || news.title}
                    </h2>

                    <p className="mt-3 text-xs text-[#64736B]">
                      {news.type === 'video' ? '觀看原始影片' : '閱讀原始報導'}
                    </p>

                  </div>

                  <ArrowUpRightIcon
                    className="mt-1 h-4 w-4 shrink-0 text-[#557D6C]"
                    aria-hidden="true"
                  />

                </a>

              </article>
            );
          })}

        </div>

        {results.length === 0 && (
          <p className="py-12 text-center text-sm text-[#64736B]">
            查無符合條件的報導。
          </p>
        )}

        <p className="mt-6 text-xs leading-6 text-[#64736B]">
          列表採用簡短主題名稱，正式報導標題、發布資訊及完整內容以原始來源為準。
        </p>

      </section>

    </div>
  );
}
