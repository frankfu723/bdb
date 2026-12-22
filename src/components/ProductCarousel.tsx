'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

interface ProductCarouselProps {
  images: string[];
  title: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export default function ProductCarousel({
  images,
  title,
  className = 'aspect-[5/4]',
  sizes = '(max-width: 767px) 100vw, (max-width: 1400px) 33vw, 420px',
  priority = false,
}: ProductCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStart = useRef<number | null>(null);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const getImageScale = (image: string) => {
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
  };

  if (images.length === 0) return null;

  return (
    <div
      className="relative w-full"
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title}產品圖片`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (images.length <= 1) return;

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
      {/* Product Images */}
      <div
        className={`relative w-full overflow-hidden rounded-2xl border border-gray-100 bg-white ${className}`}
        style={{ touchAction: 'pan-y' }}
        onTouchStart={(e) => {
          touchStart.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStart.current === null) return;

          const distance =
            touchStart.current - e.changedTouches[0].clientX;

          if (images.length > 1) {
            if (distance > 45) nextSlide();
            if (distance < -45) prevSlide();
          }

          touchStart.current = null;
        }}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
      >
        {images.map((image, index) => (
          <div
            key={image}
            aria-hidden={index !== currentIndex}
            className={`absolute inset-0 transition-opacity duration-500 ease-in-out motion-reduce:transition-none ${
              index === currentIndex
                ? 'opacity-100'
                : 'pointer-events-none opacity-0'
            }`}
          >
            <Image
              src={image}
              alt={`${title} - 產品圖片 ${index + 1}`}
              fill
              quality={90}
              sizes={sizes}
              priority={priority && index === 0}
              className="object-contain p-3 sm:p-4"
              style={{
                transform: `scale(${getImageScale(image)})`,
                transformOrigin: 'center',
              }}
              draggable={false}
            />
          </div>
        ))}

        {images.length > 1 && (
          <>
            {/* Previous Button */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="上一張圖片"
              className="absolute left-0 top-1/2 z-10 flex h-11 w-8 -translate-y-1/2 items-center justify-center text-gray-400 transition-colors hover:text-green-900"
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

            {/* Next Button */}
            <button
              type="button"
              onClick={nextSlide}
              aria-label="下一張圖片"
              className="absolute right-0 top-1/2 z-10 flex h-11 w-8 -translate-y-1/2 items-center justify-center text-gray-400 transition-colors hover:text-green-900"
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

            {/* Image Counter */}
            <div
              aria-live="polite"
              className="absolute right-3 top-3 text-[11px] font-medium tabular-nums text-gray-400"
            >
              {currentIndex + 1} / {images.length}
            </div>
          </>
        )}
      </div>

      {/* Pagination Dots */}
      {images.length > 1 && (
        <div className="mt-3 flex items-center justify-center gap-1">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`切換至第 ${index + 1} 張圖片`}
              aria-current={currentIndex === index}
              className="flex h-6 items-center justify-center px-1"
            >
              <span
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? 'w-6 bg-green-900'
                    : 'w-1.5 bg-gray-300 hover:bg-gray-400'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}