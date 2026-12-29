
'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';

import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/outline';

import { IS_CHINA } from '@/config/site';

import {
  PET_OXY_PRODUCT_IMAGES,
} from '@/data/regional/products/pet-oxy';

// ==================================================
// PRODUCT IMAGES
// ==================================================

const IMAGES = PET_OXY_PRODUCT_IMAGES.gallery;

const LABELS = IS_CHINA
  ? ['产品外观', '正面视图', '侧面视图']
  : ['產品外觀', '正面視圖', '側面視圖'];

const TEXT = {
  gallery: IS_CHINA ? '产品图片展示' : '產品圖片展示',

  carousel: IS_CHINA ? '轮播' : '輪播',

  previous: IS_CHINA ? '上一张图片' : '上一張圖片',

  next: IS_CHINA ? '下一张图片' : '下一張圖片',

  image: IS_CHINA ? '产品图片' : '產品圖片',
};

// ==================================================
// NAVIGATION STYLE
// ==================================================

const ARROW_CLASS = IS_CHINA
  ? `
    absolute top-1/2 z-10
    flex h-10 w-10 -translate-y-1/2
    items-center justify-center
    rounded-full border border-white/60
    bg-white/85 text-[#0C3028]
    shadow-sm backdrop-blur-sm
    transition-colors duration-200
    hover:bg-white sm:h-12 sm:w-12
  `
  : `
    absolute top-1/2 z-10
    flex h-11 w-8 -translate-y-1/2
    items-center justify-center
    text-[#557D6C]
    transition-colors duration-200
    hover:text-[#0C3028]
    focus-visible:outline
    focus-visible:outline-2
    focus-visible:outline-[#557D6C]
  `;

// ==================================================
// PRODUCT GALLERY
// ==================================================

export default function ProductGallery() {

  const [activeIndex, setActiveIndex] = useState(0);

  const touchStart = useRef<{
    x: number;
    y: number;
  } | null>(null);

  const hasMultipleImages = IMAGES.length > 1;

  const goToPrevious = () => {
    if (!hasMultipleImages) return;

    setActiveIndex(
      (current) =>
        (current - 1 + IMAGES.length) % IMAGES.length,
    );
  };

  const goToNext = () => {
    if (!hasMultipleImages) return;

    setActiveIndex(
      (current) =>
        (current + 1) % IMAGES.length,
    );
  };

  if (IMAGES.length === 0) return null;

  return (
    <section className={
      IS_CHINA
        ? 'bg-white py-6 sm:py-8 lg:py-10'
        : 'w-full bg-white'
    }>

      <div className={`
        mx-auto w-full
        ${IS_CHINA ? 'max-w-5xl' : ''}
      `}>

        {/* ==========================================
            PRODUCT CAROUSEL
        ========================================== */}

        <div
          role="region"
          aria-roledescription={TEXT.carousel}
          aria-label={TEXT.gallery}
          tabIndex={hasMultipleImages ? 0 : undefined}
          className={`
            group relative aspect-[4/3]
            w-full touch-pan-y overflow-hidden
            bg-[#F3F4F4]
            focus-visible:outline
            focus-visible:outline-2
            focus-visible:outline-[#557D6C]
            ${
              IS_CHINA
                ? 'rounded-md'
                : 'rounded-xl border border-[#E1E8E3]'
            }
          `}

          onKeyDown={(event) => {
            if (!hasMultipleImages) return;

            if (event.key === 'ArrowLeft') {
              event.preventDefault();
              goToPrevious();
            }

            if (event.key === 'ArrowRight') {
              event.preventDefault();
              goToNext();
            }
          }}

          onTouchStart={(event) => {
            const touch = event.touches[0];

            if (!touch || event.touches.length !== 1) {
              return;
            }

            touchStart.current = {
              x: touch.clientX,
              y: touch.clientY,
            };
          }}

          onTouchEnd={(event) => {
            const start = touchStart.current;
            const touch = event.changedTouches[0];

            touchStart.current = null;

            if (!start || !touch) return;

            const distanceX = start.x - touch.clientX;
            const distanceY = start.y - touch.clientY;

            // Ignore vertical scrolling.

            if (
              Math.abs(distanceX) <= 50 ||
              Math.abs(distanceX) <= Math.abs(distanceY)
            ) {
              return;
            }

            if (distanceX > 0) {
              goToNext();
            } else {
              goToPrevious();
            }
          }}

          onTouchCancel={() => {
            touchStart.current = null;
          }}
        >

          {/* IMAGE TRACK */}

          <div
            className="
              flex h-full w-full
              transition-transform duration-500
              ease-in-out
              motion-reduce:transition-none
            "
            style={{
              transform: `translateX(-${activeIndex * 100}%)`,
            }}
          >

            {IMAGES.map((image, index) => (

              <div
                key={`${image}-${index}`}
                aria-hidden={activeIndex !== index}
                className="
                  relative h-full
                  w-full shrink-0
                "
              >

                <Image
                  src={image}
                  alt={
                    LABELS[index] ||
                    `${TEXT.image} ${index + 1}`
                  }
                  fill
                  quality={90}
                  priority={index === 0}
                  sizes={
                    IS_CHINA
                      ? '(max-width: 1024px) 100vw, 1024px'
                      : '(max-width: 1023px) 100vw, (max-width: 1439px) 55vw, 760px'
                  }
                  className="object-contain"
                  draggable={false}
                />

              </div>

            ))}

          </div>

          {/* NAVIGATION ARROWS */}

          {hasMultipleImages && (
            <>

              <button
                type="button"
                onClick={goToPrevious}
                aria-label={TEXT.previous}
                className={`
                  ${ARROW_CLASS}
                  ${
                    IS_CHINA
                      ? 'left-3 sm:left-5'
                      : 'left-1 sm:left-2'
                  }
                `}
              >

                <ChevronLeftIcon
                  aria-hidden="true"
                  className={
                    IS_CHINA
                      ? 'h-5 w-5'
                      : 'h-4 w-4'
                  }
                />

              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label={TEXT.next}
                className={`
                  ${ARROW_CLASS}
                  ${
                    IS_CHINA
                      ? 'right-3 sm:right-5'
                      : 'right-1 sm:right-2'
                  }
                `}
              >

                <ChevronRightIcon
                  aria-hidden="true"
                  className={
                    IS_CHINA
                      ? 'h-5 w-5'
                      : 'h-4 w-4'
                  }
                />

              </button>

            </>
          )}

          <span
            aria-live="polite"
            className="sr-only"
          >
            {
              LABELS[activeIndex] ||
              `${TEXT.image} ${activeIndex + 1}`
            }
          </span>

        </div>

        {/* ==========================================
            TAIWAN PAGINATION
        ========================================== */}

        {!IS_CHINA && hasMultipleImages && (

          <div className="
            mt-3 grid
            grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]
            items-center gap-2 px-1
          ">

            {/* CURRENT IMAGE LABEL */}

            <p className="
              min-w-0 text-xs font-medium
              text-[#557D6C] sm:text-sm
            ">
              {
                LABELS[activeIndex] ||
                `${TEXT.image} ${activeIndex + 1}`
              }
            </p>

            {/* PAGINATION */}

            <div className="
              flex items-center
              justify-center gap-1
            ">

              {IMAGES.map((image, index) => (

                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={
                    LABELS[index] ||
                    `${TEXT.image} ${index + 1}`
                  }
                  aria-current={
                    index === activeIndex
                      ? true
                      : undefined
                  }
                  className="
                    flex h-8 items-center
                    justify-center rounded-full px-1
                    focus-visible:outline
                    focus-visible:outline-2
                    focus-visible:outline-[#557D6C]
                  "
                >

                  <span className={`
                    h-1.5 rounded-full
                    transition-all
                    motion-reduce:transition-none
                    ${
                      index === activeIndex
                        ? 'w-6 bg-[#0C3028]'
                        : 'w-1.5 bg-gray-300'
                    }
                  `} />

                </button>

              ))}

            </div>

            {/* IMAGE COUNTER */}

            <p className="
              justify-self-end
              whitespace-nowrap
              text-[11px] font-medium
              tracking-wider tabular-nums
              text-[#64736B]
            ">
              {String(activeIndex + 1).padStart(2, '0')}
              {' / '}
              {String(IMAGES.length).padStart(2, '0')}
            </p>

          </div>

        )}

      </div>

    </section>
  );
}
