
'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  PlayIcon,
  XMarkIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
} from '@heroicons/react/24/outline';

type Video = {
  number: string;
  title: string;
  description: string;
  category: string;
  en: string;
  url: string;
};

const FEATURED_VIDEOS: Video[] = [
  {
    number: '01',
    title: '毛孩術後恢復快慢差在哪？',
    description:
      '從氧氣支持、術後修復環境與恢復黃金期的角度，帶飼主了解毛孩術後照護可以關注哪些重點。',
    category: '寵物術後照護',
    en: 'Postoperative Care',
    url: 'https://www.instagram.com/reel/DX5irJDO2Qs/',
  },
  {
    number: '02',
    title: '狗狗皮膚病，一直好不了？',
    description:
      '以科普角度說明氧氣、循環與皮膚修復環境之間的關係，幫助飼主建立正確照護觀念。',
    category: '寵物皮膚照護',
    en: 'Veterinary Skin Care',
    url: 'https://www.instagram.com/reel/DX5kLrYJ8BD/',
  },
  {
    number: '03',
    title: '運動補蛋白質很正常，但你補過氧氣嗎？',
    description:
      '用健身族熟悉的補充觀念切入，說明氧氣在運動恢復與身體保養中的角色。',
    category: '運動恢復',
    en: 'Sports Recovery',
    url: 'https://www.instagram.com/reel/DX6oQqEPPxb/',
  },
];

export default function FeaturedVideos() {
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  function openVideo(video: Video) {
    setActiveVideo(video);
    dialogRef.current?.showModal();
  }

  function closeVideo() {
    dialogRef.current?.close();
    setActiveVideo(null);
  }

  // Lock background scrolling
  useEffect(() => {
    if (!activeVideo) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeVideo]);

  return (
    <>
      {/* ==========================================
          FEATURED VIDEOS
      ========================================== */}

      <section className="bg-[#F5F7F5] py-16 font-sans sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">

          {/* Section Heading */}

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div className="max-w-3xl">

              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-7 shrink-0 bg-[#557D6C]"
                />

                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#557D6C] sm:text-xs">
                  04 / Knowledge &amp; Resources
                </p>
              </div>

              <h2 className="mt-5 break-keep text-[30px] font-semibold leading-[1.35] tracking-tight text-[#0C3028] sm:text-[36px] lg:text-[40px]">
                氧艙科普影音精選
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-[1.9] text-[#64736B] sm:text-[17px]">
                透過簡單易懂的影音內容，認識寵物照護、人體氧氣支持與相關科普知識。
              </p>

            </div>

            <Link
              href="/resources/videos"
              className="
                group inline-flex shrink-0
                items-center gap-4 self-start
                whitespace-nowrap
                border-b border-[#0C3028]
                pb-2.5 text-[15px] font-semibold
                text-[#0C3028]
                transition-colors duration-200
                hover:border-[#557D6C]
                hover:text-[#557D6C]
                md:self-auto
              "
            >
              查看所有影片

              <ArrowRightIcon
                aria-hidden="true"
                className="h-[18px] w-[18px] transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>

          </div>

          {/* Video Cards */}

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-12 lg:gap-8">

            {FEATURED_VIDEOS.map((video) => (
              <article
                key={video.number}
                className="
                  group relative flex h-full min-w-0
                  flex-col overflow-hidden
                  rounded-lg border border-[#DFE6E1]
                  bg-white p-6
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-[#91B6A7]
                  hover:shadow-[0_8px_30px_rgba(12,48,40,0.06)]
                  motion-reduce:transform-none
                  motion-reduce:transition-none
                  sm:p-7 lg:p-8
                "
              >

                {/* Category */}

                <div className="flex items-center justify-between gap-4">

                  <div className="inline-flex items-center gap-2 rounded-sm bg-[#EDF3EF] px-3 py-2">

                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#557D6C]"
                    />

                    <span className="whitespace-nowrap text-[13px] font-medium text-[#557D6C]">
                      {video.category}
                    </span>

                  </div>

                  <span className="text-[12px] font-medium tabular-nums tracking-wider text-[#87978E]">
                    / {video.number}
                  </span>

                </div>

                {/* Play Icon */}

                <div className="mt-8 flex items-center gap-4">

                  <div
                    className="
                      flex h-14 w-14 shrink-0
                      items-center justify-center
                      rounded-full
                      border border-[#DCE5DF]
                      bg-[#F5F8F6]
                      text-[#0C3028]
                      transition-colors duration-300
                      group-hover:border-[#0C3028]
                      group-hover:bg-[#0C3028]
                      group-hover:text-white
                    "
                  >
                    <PlayIcon
                      aria-hidden="true"
                      className="ml-0.5 h-6 w-6"
                    />
                  </div>

                  <div className="min-w-0">

                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#557D6C]">
                      BDB Knowledge
                    </p>

                    <p className="mt-1.5 text-[12px] leading-relaxed text-[#74857A]">
                      {video.en}
                    </p>

                  </div>

                </div>

                {/* Video Title */}

                <h3 className="mt-7 text-[21px] font-semibold leading-[1.65] tracking-tight text-[#0C3028] lg:text-[23px]">
                  {video.title}
                </h3>

                {/* Description */}

                <p className="mt-4 flex-1 text-[15px] leading-[1.95] text-[#64736B]">
                  {video.description}
                </p>

                {/* Card Footer */}

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#E1E8E3] pt-5">

                  <span className="text-[14px] font-semibold text-[#0C3028]">
                    立即觀看影片
                  </span>

                  <ArrowUpRightIcon
                    aria-hidden="true"
                    className="
                      h-[19px] w-[19px] shrink-0
                      text-[#557D6C]
                      transition-transform duration-200
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5
                    "
                  />

                </div>

                {/* Entire Card Clickable */}

                <button
                  type="button"
                  aria-label={`觀看影片：${video.title}`}
                  aria-haspopup="dialog"
                  onClick={(event) => {
                    triggerRef.current = event.currentTarget;
                    openVideo(video);
                  }}
                  className="
                    absolute inset-0 z-10
                    cursor-pointer rounded-lg
                    focus-visible:outline
                    focus-visible:outline-2
                    focus-visible:outline-offset-[-3px]
                    focus-visible:outline-[#557D6C]
                  "
                />

              </article>
            ))}

          </div>

        </div>
      </section>

      {/* ==========================================
          INSTAGRAM VIDEO MODAL
      ========================================== */}

      <dialog
        ref={dialogRef}
        aria-labelledby="featured-video-title"
        onCancel={(event) => {
          event.preventDefault();
          closeVideo();
        }}
        onClose={() => {
          setActiveVideo(null);
          triggerRef.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeVideo();
          }
        }}
        className="
          fixed inset-0 m-auto
          w-[calc(100%-32px)]
          max-w-[480px]
          max-h-[94dvh]
          overflow-y-auto
          rounded-xl border-0
          bg-white p-0
          font-sans text-[#0C3028]
          shadow-2xl
          backdrop:bg-black/75
          backdrop:backdrop-blur-sm
        "
      >

        {activeVideo && (
          <div className="w-full">

            {/* Modal Header */}

            <div className="flex items-start justify-between gap-4 border-b border-[#E1E8E3] px-5 py-4">

              <div className="min-w-0">

                <p className="text-xs font-medium text-[#557D6C]">
                  {activeVideo.category}
                </p>

                <h3
                  id="featured-video-title"
                  className="mt-2 text-base font-semibold leading-relaxed sm:text-lg"
                >
                  {activeVideo.title}
                </h3>

              </div>

              {/* Close Button */}

              <button
                type="button"
                autoFocus
                onClick={closeVideo}
                aria-label="關閉影片"
                className="
                  flex h-9 w-9 shrink-0
                  items-center justify-center
                  rounded-full bg-[#F1F5F2]
                  text-[#0C3028]
                  transition-colors
                  hover:bg-[#DCE5DF]
                "
              >
                <XMarkIcon
                  aria-hidden="true"
                  className="h-5 w-5"
                />
              </button>

            </div>

            {/* Instagram Reel Player */}

            <div className="flex w-full justify-center bg-white">

              <iframe
                key={activeVideo.url}
                src={`${activeVideo.url.replace(/\/+$/, '')}/embed/`}
                title={activeVideo.title}
                className="
                  block w-full
                  h-[min(650px,65dvh)]
                  border-0 bg-white
                "
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />

            </div>

            {/* Instagram Fallback */}

            <div className="border-t border-[#E1E8E3] px-5 py-4 text-center">

              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center gap-2
                  text-[13px] font-medium
                  text-[#557D6C]
                  transition-colors
                  hover:text-[#0C3028]
                "
              >
                在 Instagram 觀看原始影片

                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="h-4 w-4"
                />
              </a>

            </div>

          </div>
        )}

      </dialog>

    </>
  );
}
