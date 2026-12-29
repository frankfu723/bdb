
'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

import { IS_CHINA } from '@/config/site';

interface ProductCarouselProps {
  images: string[];
  title: string;
  labels?: string[];
  className?: string;
  sizes?: string;
  priority?: boolean;
  variant?: 'default' | 'embedded';
  scaleImages?: boolean;
}

const TEXT = IS_CHINA
  ? {
      carousel: '轮播',
      productImage: '产品图片',
      previous: '上一张图片',
      next: '下一张图片',
      goTo: (index: number) => `切换至第 ${index} 张图片`,
    }
  : {
      carousel: '輪播',
      productImage: '產品圖片',
      previous: '上一張圖片',
      next: '下一張圖片',
      goTo: (index: number) => `切換至第 ${index} 張圖片`,
    };

// ==================================================
// IMAGE SCALE
// ==================================================

function getImageScale(image: string): number {
  const filename = image.split('/').pop();

  switch (filename) {
    case 'standard.png':
    case 'temperature.png':
      return 1.25;

    case 'package_back.png':
      return 1.2;

    default:
      return 1;
  }
}

// ==================================================
// NAVIGATION STYLE
// ==================================================

const ARROW_CLASS = `
  absolute top-1/2 z-10
  flex h-11 w-8 -translate-y-1/2
  items-center justify-center
  text-gray-400
  transition-colors duration-200
  hover:text-[#0C3028]
  focus-visible:outline
  focus-visible:outline-2
  focus-visible:outline-offset-2
  focus-visible:outline-[#557D6C]
`;

// ==================================================
// PRODUCT CAROUSEL
// ==================================================

export default function ProductCarousel({
  images,
  title,
  labels,
  className = 'aspect-[5/4]',
  sizes = '(max-width: 767px) 100vw, (max-width: 1400px) 33vw, 420px',
  priority = false,
  variant = 'default',
  scaleImages = false,
}: ProductCarouselProps) {

  const [currentIndex, setCurrentIndex] = useState(0);

  const touchStart = useRef<{
    x: number;
    y: number;
  } | null>(null);

  const embedded = variant === 'embedded';

  const activeIndex = Math.min(
    currentIndex,
    Math.max(0, images.length - 1),
  );

  const hasMultipleImages = images.length > 1;

  // ==================================================
  // NAVIGATION
  // ==================================================

  const prevSlide = () => {
    if (!hasMultipleImages) return;

    setCurrentIndex((prev) => {
      const safeIndex = Math.min(prev, images.length - 1);

      return safeIndex === 0
        ? images.length - 1
        : safeIndex - 1;
    });
  };

  const nextSlide = () => {
    if (!hasMultipleImages) return;

    setCurrentIndex((prev) => {
      const safeIndex = Math.min(prev, images.length - 1);

      return safeIndex === images.length - 1
        ? 0
        : safeIndex + 1;
    });
  };

  if (images.length === 0) return null;

  return (
    <div
      className="
        relative w-full
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-[#557D6C]
      "
      role="region"
      aria-roledescription={TEXT.carousel}
      aria-label={`${title}${TEXT.productImage}`}
      tabIndex={hasMultipleImages ? 0 : undefined}
      onKeyDown={(e) => {
        if (!hasMultipleImages) return;

        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          prevSlide();
        }

        if (e.key === 'ArrowRight') {
          e.preventDefault();
          nextSlide();
        }
      }}
    >

      {/* ==========================================
          IMAGE VIEWPORT
      ========================================== */}

      <div
        className={`
          relative w-full overflow-hidden bg-white
          ${
            embedded
              ? ''
              : 'rounded-2xl border border-gray-100'
          }
          ${className}
        `}

        style={{ touchAction: 'pan-y' }}

        onTouchStart={(e) => {
          const touch = e.touches[0];

          if (!touch || e.touches.length !== 1) return;

          touchStart.current = {
            x: touch.clientX,
            y: touch.clientY,
          };
        }}

        onTouchEnd={(e) => {
          const start = touchStart.current;
          const touch = e.changedTouches[0];

          touchStart.current = null;

          if (!start || !touch || !hasMultipleImages) return;

          const distanceX = start.x - touch.clientX;
          const distanceY = start.y - touch.clientY;

          if (
            Math.abs(distanceX) <= 45 ||
            Math.abs(distanceX) <= Math.abs(distanceY)
          ) {
            return;
          }

          if (distanceX > 0) {
            nextSlide();
          } else {
            prevSlide();
          }
        }}

        onTouchCancel={() => {
          touchStart.current = null;
        }}
      >

        {/* PRODUCT IMAGES */}

        {images.map((image, index) => (
          <div
            key={`${image}-${index}`}
            aria-hidden={index !== activeIndex}
            className={`
              absolute inset-0
              transition-opacity duration-300
              ease-in-out
              motion-reduce:transition-none
              ${
                index === activeIndex
                  ? 'opacity-100'
                  : 'pointer-events-none opacity-0'
              }
            `}
          >

            <Image
              src={image}
              alt={`${title} - ${
                labels?.[index] ||
                `${TEXT.productImage} ${index + 1}`
              }`}
              fill
              quality={90}
              sizes={sizes}
              priority={priority && index === 0}
              className={`
                object-contain
                ${
                  embedded
                    ? 'p-2 sm:p-3'
                    : 'p-3 sm:p-4'
                }
              `}
              style={{
                transform: `scale(${
                  embedded && !scaleImages ? 1 : getImageScale(image)
                })`,
                transformOrigin: 'center',
              }}
              draggable={false}
            />

          </div>
        ))}

        {/* ==========================================
            MINIMAL NAVIGATION ARROWS
        ========================================== */}

        {hasMultipleImages && (
          <>

            {/* PREVIOUS */}

            <button
              type="button"
              onClick={prevSlide}
              aria-label={TEXT.previous}
              className={`${ARROW_CLASS} left-0`}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            {/* NEXT */}

            <button
              type="button"
              onClick={nextSlide}
              aria-label={TEXT.next}
              className={`${ARROW_CLASS} right-0`}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>

          </>
        )}

      </div>

      {/* ==========================================
          PAGINATION & IMAGE COUNTER
      ========================================== */}

      {hasMultipleImages && (
        <div className={`
          grid
          grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]
          items-center gap-2
          ${
            embedded
              ? 'px-4 pb-3 pt-1 sm:px-5'
              : 'mt-3'
          }
        `}>

          {/* IMAGE LABEL */}

          <div className="
            col-start-1 row-start-1
            min-w-0
            text-xs font-medium text-[#0C3028]
            sm:text-sm
          ">
            {labels?.[activeIndex]}
          </div>

          {/* PAGINATION DOTS */}

          <div className="
            col-start-2 row-start-1
            flex items-center justify-center gap-1
          ">

            {images.map((_, index) => (

              <button
                key={index}
                type="button"
                onClick={() => setCurrentIndex(index)}
                aria-label={TEXT.goTo(index + 1)}
                aria-current={
                  activeIndex === index ? true : undefined
                }
                className="
                  flex h-8 items-center justify-center
                  rounded-full px-1
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-[#557D6C]
                "
              >

                <span className={`
                  h-1.5 rounded-full
                  transition-all duration-200
                  motion-reduce:transition-none
                  ${
                    activeIndex === index
                      ? 'w-6 bg-[#0C3028]'
                      : 'w-1.5 bg-gray-300 hover:bg-gray-400'
                  }
                `} />

              </button>

            ))}

          </div>

          {/* IMAGE COUNTER */}

          <div
            aria-live="polite"
            className="
              col-start-3 row-start-1
              justify-self-end
              whitespace-nowrap
              text-[11px] font-medium
              tracking-wider tabular-nums
              text-[#64736B]
            "
          >
            {String(activeIndex + 1).padStart(2, '0')}
            {' / '}
            {String(images.length).padStart(2, '0')}
          </div>

        </div>
      )}

    </div>
  );
}
