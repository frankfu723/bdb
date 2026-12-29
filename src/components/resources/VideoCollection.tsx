'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';

import {
  PlayIcon,
  XMarkIcon,
  ArrowUpRightIcon,
} from '@heroicons/react/24/outline';

import type { Video } from '@/data/regional/resources/videos';

export default function VideoCollection({
  items,
}: {
  items: readonly Video[];
}) {
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const titleId = useId();

  function closeVideo() {
    dialogRef.current?.close();
    setActiveVideo(null);
  }

  useEffect(() => {
    if (!activeVideo) return;

    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;

      if (dialog?.open) {
        dialog.close();
      }
    };
  }, [activeVideo]);

  return (
    <>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {items.map((video) => (
          <article
            key={video.url}
            className="
              group flex h-full min-w-0 flex-col
              overflow-hidden rounded-xl
              border border-[#DCE5DF] bg-white
              hover:border-[#8CA99A]
            "
          >

            {video.thumbnail && (
              <div className="relative aspect-video bg-[#F3F6F3]">
                <Image
                  src={video.thumbnail}
                  alt=""
                  fill
                  sizes="(max-width: 639px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            )}

            <div className="flex flex-1 flex-col p-5 sm:p-6">

              <div className="flex items-center gap-3">

                <span className="
                  flex h-11 w-11 shrink-0 items-center
                  justify-center rounded-full
                  bg-[#E5EEE9] text-[#0C3028]
                ">
                  <PlayIcon
                    className="ml-0.5 h-5 w-5"
                    aria-hidden="true"
                  />
                </span>

                <p className="text-xs font-medium text-[#557D6C]">
                  {video.category}
                </p>

              </div>

              <h3 className="
                mt-4 text-lg font-semibold leading-relaxed
                text-[#0C3028]
              ">
                {video.displayTitle || video.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-[#64736B]">
                {video.summary || video.description}
              </p>

              <button
                type="button"
                aria-haspopup="dialog"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setActiveVideo(video);
                }}
                className="
                  mt-5 flex min-h-[44px] w-full
                  items-center justify-between gap-3
                  rounded-md bg-[#F3F6F3]
                  px-4 py-3 text-sm font-semibold
                  text-[#0C3028] transition-colors
                  hover:bg-[#0C3028] hover:text-white
                "
              >
                觀看影片

                <PlayIcon
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </button>

            </div>

          </article>
        ))}

      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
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
          w-[calc(100%_-_32px)] max-w-[480px]
          max-h-[94dvh] overflow-y-auto
          rounded-xl bg-white p-0
          text-[#0C3028] shadow-2xl
          backdrop:bg-black/75
        "
      >

        {activeVideo && (
          <div>

            <div className="
              flex items-start justify-between
              gap-4 border-b border-[#DCE5DF] p-4
            ">

              <h2 id={titleId} className="font-semibold leading-7">
                {activeVideo.displayTitle || activeVideo.title}
              </h2>

              <button
                ref={closeRef}
                type="button"
                aria-label="關閉影片"
                onClick={closeVideo}
                className="
                  flex h-10 w-10 shrink-0 items-center
                  justify-center rounded-full
                  bg-[#F3F6F3] hover:bg-[#E5EEE9]
                "
              >
                <XMarkIcon className="h-5 w-5" aria-hidden="true" />
              </button>

            </div>

            <iframe
              key={activeVideo.url}
              src={activeVideo.url.replace(/\/+$/, '') + '/embed/'}
              title={activeVideo.title}
              className="
                block h-[min(650px,65dvh)]
                w-full border-0 bg-white
              "
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />

            <div className="border-t border-[#DCE5DF] px-4 py-4 text-center">

              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center gap-2
                  text-sm font-medium text-[#557D6C]
                "
              >
                在 Instagram 觀看原始影片

                <ArrowUpRightIcon
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </a>

            </div>

          </div>
        )}

      </dialog>

    </>
  );
}
