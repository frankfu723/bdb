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

// ==================================================
// PRODUCT GALLERY
// ==================================================

export default function ProductGallery() {
  const [activeIndex, setActiveIndex] = useState(0);

  const touchStartX = useRef(0);

  const goToPrevious = () => {
    setActiveIndex(
      (current) => (current - 1 + IMAGES.length) % IMAGES.length
    );
  };

  const goToNext = () => {
    setActiveIndex(
      (current) => (current + 1) % IMAGES.length
    );
  };

  return (
    <section className="bg-white py-6 sm:py-8 lg:py-10">

      <div className="mx-auto w-full max-w-5xl">

        {/* ==========================================
            PRODUCT CAROUSEL
        ========================================== */}

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={IS_CHINA ? '产品图片展示' : '產品圖片展示'}
          tabIndex={0}
          className="
            group relative aspect-[4/3]
            w-full touch-pan-y overflow-hidden
            rounded-md bg-[#F3F4F4]
            focus-visible:outline
            focus-visible:outline-2
            focus-visible:outline-[#557D6C]
          "
          onKeyDown={(event) => {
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
            touchStartX.current = event.touches[0].clientX;
          }}
          onTouchEnd={(event) => {
            const touchEndX = event.changedTouches[0].clientX;
            const distance = touchStartX.current - touchEndX;

            if (distance > 50) goToNext();
            if (distance < -50) goToPrevious();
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
                key={image}
                aria-hidden={activeIndex !== index}
                className="
                  relative h-full
                  w-full shrink-0
                "
              >

                <Image
                  src={image}
                  alt={LABELS[index]}
                  fill
                  quality={90}
                  priority={index === 0}
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-contain"
                />

              </div>

            ))}

          </div>

          {/* PREVIOUS BUTTON */}

          <button
            type="button"
            onClick={goToPrevious}
            aria-label={IS_CHINA ? '上一张图片' : '上一張圖片'}
            className="
              absolute left-3 top-1/2 z-10
              flex h-10 w-10 -translate-y-1/2
              items-center justify-center
              rounded-full border border-white/60
              bg-white/85 text-[#0C3028]
              shadow-sm backdrop-blur-sm
              transition-colors duration-200
              hover:bg-white
              sm:left-5 sm:h-12 sm:w-12
            "
          >

            <ChevronLeftIcon className="h-5 w-5" />

          </button>

          {/* NEXT BUTTON */}

          <button
            type="button"
            onClick={goToNext}
            aria-label={IS_CHINA ? '下一张图片' : '下一張圖片'}
            className="
              absolute right-3 top-1/2 z-10
              flex h-10 w-10 -translate-y-1/2
              items-center justify-center
              rounded-full border border-white/60
              bg-white/85 text-[#0C3028]
              shadow-sm backdrop-blur-sm
              transition-colors duration-200
              hover:bg-white
              sm:right-5 sm:h-12 sm:w-12
            "
          >

            <ChevronRightIcon className="h-5 w-5" />

          </button>

          <span aria-live="polite" className="sr-only">
            {LABELS[activeIndex]}
          </span>

        </div>

      </div>

    </section>
  );
}