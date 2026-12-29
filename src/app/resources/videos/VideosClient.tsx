'use client';

import { useState } from 'react';

import { VIDEOS } from '@/data/regional/resources/videos';

import ResourceHeader, {
  ResourceNotice,
  RESOURCE_CONTAINER,
} from '@/components/resources/ResourceHeader';

import VideoCollection from '@/components/resources/VideoCollection';

const FILTERS = [
  '全部影片',
  '寵物氧艙',
  '人體氧艙',
] as const;

type Filter = (typeof FILTERS)[number];

export default function VideosClient() {
  const [filter, setFilter] = useState<Filter>('全部影片');

  const results = VIDEOS.filter(
    (video) =>
      filter === '全部影片' || video.audience === filter,
  );

  return (
    <div className="w-full bg-white font-sans">

      <ResourceHeader
        current="videos"
        title="氧艙科普影音"
        description="透過科普短影片，認識氧氣科學、寵物照護與氧艙相關使用情境。"
      />

      <section className={`${RESOURCE_CONTAINER} py-8 sm:py-12`}>

        <ResourceNotice title="科普內容說明">
          <p>
            影片僅供一般知識參考，不構成醫療診斷、治療建議或產品療效保證。
            個人及寵物健康問題請諮詢專業醫師或獸醫師。
          </p>
        </ResourceNotice>

        <div
          role="group"
          aria-label="影片分類"
          className="mt-7 flex flex-wrap gap-2"
        >

          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={`
                rounded-lg border px-4 py-3 text-sm font-medium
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
          共 {results.length} 支影片
        </p>

        <div className="mt-5">
          <VideoCollection items={results} />
        </div>

      </section>

    </div>
  );
}
