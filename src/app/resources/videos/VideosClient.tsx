
'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

import {
  PlayIcon,
  XMarkIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  InformationCircleIcon,
} from '@heroicons/react/24/outline';

// ==================================================
// TYPES
// ==================================================

type Video = {
  title: string;
  description: string;
  category: string;
  audience: '寵物氧艙' | '人體氧艙';
  url: string;
};

// ==================================================
// VIDEO DATA
// ==================================================

const videos: Video[] = [
  {
    title: '毛孩術後恢復快慢差在哪？',
    description:
      '從氧氣支持、術後修復環境與恢復黃金期的角度，帶飼主了解毛孩術後照護可以關注哪些重點。',
    category: '寵物術後照護',
    audience: '寵物氧艙',
    url: 'https://www.instagram.com/reel/DX5irJDO2Qs/',
  },
  {
    title: '狗狗皮膚病，一直好不了？',
    description:
      '以科普角度說明氧氣、循環與皮膚修復環境之間的關係，幫助飼主建立正確照護觀念。',
    category: '寵物皮膚照護',
    audience: '寵物氧艙',
    url: 'https://www.instagram.com/reel/DX5kLrYJ8BD/',
  },
  {
    title: '毛孩也需要深呼吸！',
    description:
      '用簡單方式說明毛孩在恢復、疲勞或壓力狀態下，為什麼氧氣支持是值得理解的照護概念。',
    category: '寵物氧氣科普',
    audience: '寵物氧艙',
    url: 'https://www.instagram.com/reel/DX5logpNJZd/',
  },
  {
    title: '毛孩術後康復，錯過黃金72小時會怎樣？',
    description:
      '以術後黃金72小時為主題，說明早期照護、氧氣支持與恢復環境的重要性。',
    category: '寵物術後照護',
    audience: '寵物氧艙',
    url: 'https://www.instagram.com/reel/DX6l45Uys6f/',
  },
  {
    title: '寵物也會有高原反應？',
    description:
      '用「高原反應」作為比喻，讓飼主更容易理解缺氧感、呼吸負擔與氧氣環境的概念。',
    category: '寵物氧氣科普',
    audience: '寵物氧艙',
    url: 'https://www.instagram.com/reel/DX6mNawN6e0/',
  },
  {
    title: '貓咪看診 vs. 進艙療癒，有什麼差別？',
    description:
      '說明一般看診與氧艙體驗在目的、情境與照護感受上的差異，降低飼主對氧艙的陌生感。',
    category: '寵物使用情境',
    audience: '寵物氧艙',
    url: 'https://www.instagram.com/reel/DX6mpiasKy2/',
  },
  {
    title: '同樣練腿，別人隔天照跑，你卻走不動？',
    description:
      '從運動後疲勞、肌肉修復與氧氣供應的角度，認識氧艙在恢復保養上的應用。',
    category: '運動恢復',
    audience: '人體氧艙',
    url: 'https://www.instagram.com/reel/DX6nTUnNmb6/',
  },
  {
    title: '失眠，可能和缺氧有關？',
    description:
      '以日常保養角度說明睡眠品質、身體壓力與氧氣狀態之間可能存在的關聯。',
    category: '日常保養',
    audience: '人體氧艙',
    url: 'https://www.instagram.com/reel/DX6ni3MsX42/',
  },
  {
    title: '專注力與運動表現的秘密',
    description:
      '介紹氧氣與大腦專注、體能輸出、恢復效率之間的基本概念，適合運動族群快速理解。',
    category: '人體氧氣科普',
    audience: '人體氧艙',
    url: 'https://www.instagram.com/reel/DX6oE6sPRKy/',
  },
  {
    title: '運動補蛋白質很正常，但你補過氧氣嗎？',
    description:
      '用健身族熟悉的補充觀念切入，說明氧氣在運動恢復與身體保養中的角色。',
    category: '運動恢復',
    audience: '人體氧艙',
    url: 'https://www.instagram.com/reel/DX6oQqEPPxb/',
  },
];

const petVideos = videos.filter(
  (video) => video.audience === '寵物氧艙'
);

const humanVideos = videos.filter(
  (video) => video.audience === '人體氧艙'
);

const disclaimerNote =
  '本專區內容為一般科普與產品知識介紹，非醫療診斷、治療建議或療效保證。如涉及個人健康、睡眠問題、運動傷害、寵物疾病、術後照護或特殊身體狀況，請諮詢專業醫師、獸醫師或相關專業人員。';

const CONTAINER =
  'mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12';

// ==================================================
// VIDEO CARD
// ==================================================

function VideoCard({
  video,
  index,
  onPlay,
}: {
  video: Video;
  index: number;
  onPlay: (
    video: Video,
    trigger: HTMLButtonElement
  ) => void;
}) {
  return (
    <article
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
        sm:p-7
      "
    >

      {/* Category */}

      <div className="flex items-center justify-between gap-4">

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
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#557D6C]"
          />

          {video.category}
        </span>

        <span className="text-xs font-medium tabular-nums tracking-wider text-[#87978E]">
          / {String(index + 1).padStart(2, '0')}
        </span>

      </div>

      {/* Play Icon */}

      <div className="mt-7 flex items-center gap-4">

        <div
          className="
            flex h-12 w-12 shrink-0
            items-center justify-center
            rounded-full border border-[#DCE5DF]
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
            className="ml-0.5 h-5 w-5"
          />
        </div>

        <div className="min-w-0">

          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#557D6C]">
            BDB Knowledge
          </p>

          <p className="mt-1.5 text-xs text-[#64736B]">
            {video.audience === '寵物氧艙'
              ? 'Veterinary Knowledge'
              : 'Human Wellness'}
          </p>

        </div>

      </div>

      {/* Video Title */}

      <h3
        className="
          mt-6 text-[21px] font-semibold
          leading-[1.65] tracking-tight
          text-[#0C3028]
        "
      >
        {video.title}
      </h3>

      {/* Description */}

      <p
        className="
          mt-4 flex-1 text-[15px]
          leading-[1.9] text-[#64736B]
        "
      >
        {video.description}
      </p>

      {/* Card Footer */}

      <div
        className="
          mt-7 flex items-center
          justify-between gap-4
          border-t border-[#E1E8E3]
          pt-5
        "
      >
        <span className="text-sm font-semibold text-[#0C3028]">
          立即觀看影片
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

      <button
        type="button"
        aria-label={`觀看影片：${video.title}`}
        aria-haspopup="dialog"
        onClick={(event) => {
          onPlay(video, event.currentTarget);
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
  );
}

// ==================================================
// VIDEO SECTION
// ==================================================

function VideoSection({
  id,
  number,
  eyebrow,
  title,
  description,
  items,
  onPlay,
}: {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  items: Video[];
  onPlay: (
    video: Video,
    trigger: HTMLButtonElement
  ) => void;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28"
    >

      {/* Section Header */}

      <div
        className="
          flex flex-col justify-between gap-5
          border-b border-[#DCE5DF] pb-7
          sm:flex-row sm:items-end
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
                uppercase tracking-[0.18em]
                text-[#557D6C]
                sm:text-xs
              "
            >
              {number} / {eyebrow}
            </p>

          </div>

          <h2
            className="
              mt-5 text-[28px] font-semibold
              leading-snug tracking-tight
              text-[#0C3028]
              sm:text-[34px]
            "
          >
            {title}
          </h2>

          <p
            className="
              mt-4 max-w-3xl text-base
              leading-[1.9] text-[#64736B]
            "
          >
            {description}
          </p>

        </div>

        <div className="shrink-0">

          <span
            className="
              inline-flex items-center gap-2
              rounded-sm border border-[#DCE5DF]
              bg-white px-3 py-2
              text-[13px] font-medium
              text-[#557D6C]
            "
          >
            <PlayIcon
              aria-hidden="true"
              className="h-4 w-4"
            />

            {items.length} 支影片

          </span>

        </div>

      </div>

      {/* Video Grid */}

      <div
        className="
          mt-8 grid grid-cols-1
          items-stretch gap-6
          md:grid-cols-2
          xl:grid-cols-3
          xl:gap-7
        "
      >
        {items.map((video, index) => (
          <VideoCard
            key={video.url}
            video={video}
            index={index}
            onPlay={onPlay}
          />
        ))}
      </div>

    </section>
  );
}

// ==================================================
// MAIN PAGE
// ==================================================

export default function VideosPage() {
  const [activeVideo, setActiveVideo] =
    useState<Video | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const triggerRef = useRef<HTMLButtonElement | null>(null);

  // Open Video

  function openVideo(
    video: Video,
    trigger: HTMLButtonElement
  ) {
    triggerRef.current = trigger;
    setActiveVideo(video);
  }

  // Close Video

  function closeVideo() {
    dialogRef.current?.close();
    setActiveVideo(null);
  }

  // Modal lifecycle and scroll lock

  useEffect(() => {
    if (!activeVideo) return;

    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    closeButtonRef.current?.focus();

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;

      if (dialog?.open) {
        dialog.close();
      }
    };
  }, [activeVideo]);

  return (
    <main className="w-full bg-white font-sans text-[#33443D]">

      {/* ==================================================
          01. PAGE HEADER
      ================================================== */}

      <section
        className="
          border-b border-[#E1E8E3]
          bg-[#F1F5F2]
        "
      >
        <div
          className={`
            ${CONTAINER}
            py-14 sm:py-20 lg:py-24
          `}
        >

          {/* Breadcrumb */}

          <nav
            aria-label="目前頁面位置"
            className="
              mb-10 flex flex-wrap
              items-center gap-3
              text-xs text-[#64736B]
            "
          >
            <Link
              href="/"
              className="transition-colors hover:text-[#0C3028]"
            >
              首頁
            </Link>

            <span aria-hidden="true">/</span>

            <span className="font-medium text-[#0C3028]">
              氧艙科普影音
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
                  text-[#557D6C]
                  sm:text-xs
                "
              >
                Knowledge &amp; Resources
              </p>

            </div>

            <h1
              className="
                mt-6 text-[36px] font-semibold
                leading-[1.3] tracking-tight
                text-[#0C3028]
                sm:text-[48px]
                lg:text-[56px]
              "
            >
              氧艙科普影音
            </h1>

            <p
              className="
                mt-4 text-sm font-medium
                tracking-[0.08em]
                text-[#557D6C]
                sm:text-base
              "
            >
              Oxygen Chamber Knowledge
            </p>

            <p
              className="
                mt-7 max-w-3xl
                text-base leading-[1.95]
                text-[#64736B]
                sm:text-[18px]
              "
            >
              透過簡單易懂的短影片，認識氧艙原理、
              毛孩照護、人體氧氣支持、運動恢復與日常保養觀念，
              建立正確的氧艙使用認知。
            </p>

          </div>

          {/* Category Navigation */}

          <div
            className="
              mt-10 grid grid-cols-1
              gap-4 sm:grid-cols-2
              lg:max-w-3xl
            "
          >

            <Link
              href="#pet-videos"
              className="
                group flex items-center
                justify-between gap-5
                rounded-md border border-[#DCE5DF]
                bg-white p-5 sm:p-6
                transition-colors duration-200
                hover:border-[#91B6A7]
              "
            >

              <div>

                <p className="text-xs font-medium tracking-wide text-[#557D6C]">
                  PET OXYGEN CHAMBER
                </p>

                <p className="mt-2 text-lg font-semibold text-[#0C3028]">
                  寵物氧艙科普
                </p>

                <p className="mt-2 text-sm text-[#64736B]">
                  {petVideos.length} 支影片
                </p>

              </div>

              <ArrowRightIcon
                aria-hidden="true"
                className="
                  h-5 w-5 shrink-0
                  text-[#557D6C]
                  transition-transform duration-200
                  group-hover:translate-x-1
                  motion-reduce:transition-none
                "
              />

            </Link>

            <Link
              href="#human-videos"
              className="
                group flex items-center
                justify-between gap-5
                rounded-md border border-[#DCE5DF]
                bg-white p-5 sm:p-6
                transition-colors duration-200
                hover:border-[#91B6A7]
              "
            >

              <div>

                <p className="text-xs font-medium tracking-wide text-[#557D6C]">
                  HUMAN OXYGEN CHAMBER
                </p>

                <p className="mt-2 text-lg font-semibold text-[#0C3028]">
                  人體氧艙科普
                </p>

                <p className="mt-2 text-sm text-[#64736B]">
                  {humanVideos.length} 支影片
                </p>

              </div>

              <ArrowRightIcon
                aria-hidden="true"
                className="
                  h-5 w-5 shrink-0
                  text-[#557D6C]
                  transition-transform duration-200
                  group-hover:translate-x-1
                  motion-reduce:transition-none
                "
              />

            </Link>

          </div>

        </div>
      </section>

      {/* ==================================================
          02. KNOWLEDGE NOTICE
      ================================================== */}

      <section className="bg-white">
        <div className={`${CONTAINER} pt-10 sm:pt-14`}>

          <div
            className="
              flex items-start gap-4
              rounded-md border border-[#E1E8E3]
              bg-[#F8FAF8] p-5
              sm:gap-5 sm:p-6
            "
          >

            <InformationCircleIcon
              aria-hidden="true"
              className="
                mt-0.5 h-6 w-6 shrink-0
                text-[#557D6C]
              "
            />

            <div>

              <h2 className="text-[15px] font-semibold text-[#0C3028]">
                科普內容說明
              </h2>

              <p
                className="
                  mt-2 text-[14px]
                  leading-[1.9]
                  text-[#64736B]
                "
              >
                本專區以科普方式說明氧氣、壓力與身體恢復之間的關係，
                內容涵蓋寵物術後照護、皮膚照護、氧氣支持、
                運動恢復、睡眠與專注力等主題。
              </p>

              <p className="mt-3 text-[13px] leading-[1.9] text-[#64736B]">
                影片內容僅供一般知識參考，不作為醫療診斷、
                治療建議或療效保證。
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* ==================================================
          03. PET VIDEOS
      ================================================== */}

      <section className="bg-white py-14 sm:py-20">
        <div className={CONTAINER}>

          <VideoSection
            id="pet-videos"
            number="01"
            eyebrow="Pet Oxygen Chamber"
            title="寵物氧艙科普"
            description="以飼主容易理解的方式，介紹毛孩術後恢復、皮膚照護、氧氣支持與進艙情境，降低大眾對寵物氧艙的陌生感。"
            items={petVideos}
            onPlay={openVideo}
          />

        </div>
      </section>

      {/* ==================================================
          04. HUMAN VIDEOS
      ================================================== */}

      <section
        className="
          border-y border-[#E1E8E3]
          bg-[#F1F5F2]
          py-14 sm:py-20
        "
      >
        <div className={CONTAINER}>

          <VideoSection
            id="human-videos"
            number="02"
            eyebrow="Human Oxygen Chamber"
            title="人體氧艙科普"
            description="從運動恢復、睡眠品質、專注力與日常保養切入，讓大眾快速理解氧氣在身體恢復與狀態管理中的角色。"
            items={humanVideos}
            onPlay={openVideo}
          />

        </div>
      </section>

      {/* ==================================================
          05. DISCLAIMER
      ================================================== */}

      <section className="bg-white py-12 sm:py-16">
        <div className={CONTAINER}>

          <div className="border-l-2 border-[#91B6A7] pl-5 sm:pl-6">

            <p
              className="
                text-[11px] font-semibold
                uppercase tracking-[0.18em]
                text-[#557D6C]
              "
            >
              Important Notice
            </p>

            <h2 className="mt-2 text-lg font-semibold text-[#0C3028]">
              免責聲明
            </h2>

            <p
              className="
                mt-4 max-w-5xl
                text-[14px] leading-[1.95]
                text-[#64736B]
              "
            >
              {disclaimerNote}
            </p>

            <Link
              href="/disclaimer"
              className="
                mt-5 inline-flex items-center
                gap-2 text-sm font-medium
                text-[#0C3028]
                transition-colors
                hover:text-[#557D6C]
              "
            >
              查看完整免責聲明

              <ArrowUpRightIcon
                aria-hidden="true"
                className="h-4 w-4"
              />

            </Link>

          </div>

        </div>
      </section>

      {/* ==================================================
          06. INSTAGRAM VIDEO MODAL
      ================================================== */}

      <dialog
        ref={dialogRef}
        aria-labelledby="video-modal-title"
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

            <div
              className="
                flex items-start justify-between
                gap-4 border-b border-[#E1E8E3]
                px-5 py-4
              "
            >

              <div className="min-w-0">

                <p className="text-xs font-medium text-[#557D6C]">
                  {activeVideo.category}
                </p>

                <h2
                  id="video-modal-title"
                  className="
                    mt-2 text-base font-semibold
                    leading-relaxed
                    sm:text-lg
                  "
                >
                  {activeVideo.title}
                </h2>

              </div>

              {/* Close Button */}

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeVideo}
                aria-label="關閉影片"
                className="
                  flex h-9 w-9 shrink-0
                  items-center justify-center
                  rounded-full
                  bg-[#F1F5F2]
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
                  block h-[min(650px,65dvh)]
                  w-full border-0
                  bg-white
                "
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />

            </div>

            {/* Instagram Fallback */}

            <div
              className="
                border-t border-[#E1E8E3]
                px-5 py-4 text-center
              "
            >

              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center
                  gap-2 text-[13px]
                  font-medium text-[#557D6C]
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

    </main>
  );
}
