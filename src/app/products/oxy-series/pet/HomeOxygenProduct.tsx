import Image from 'next/image';
import Link from 'next/link';

import { IS_CHINA } from '@/config/site';

import {
  ArrowRightIcon,
  PhotoIcon,
} from '@heroicons/react/24/outline';

import type {
  PetHomeOxyProduct,
  PetHomeOxyImage,
} from '@/data/regional/products/pet-home-oxy';

// ==================================================
// PRODUCT VISUAL
// ==================================================

type ProductVisualProps = {
  image?: PetHomeOxyImage;
  className?: string;
  priority?: boolean;
};

export function HomeOxygenVisual({
  image,
  className = 'aspect-[5/4]',
  priority = false,
}: ProductVisualProps) {
  return (
    <div
      className={`
        relative w-full overflow-hidden
        rounded-md border border-[#DCE5DF]
        bg-[#F6F8F6]
        ${className}
      `}
    >
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          quality={90}
          sizes="(max-width: 767px) 100vw, 50vw"
          className="object-contain p-4 sm:p-6"
        />
      ) : (
        <div
          className="
            absolute inset-0
            flex flex-col items-center justify-center
            px-6 text-center
          "
        >
          <PhotoIcon
            aria-hidden="true"
            className="
              h-10 w-10
              stroke-[1]
              text-[#91A99D]
              sm:h-14 sm:w-14
            "
          />

          <p
            className="
              mt-4 text-sm font-medium
              tracking-wide text-[#64736B]
            "
          >
            {IS_CHINA ? '产品图片待更新' : '產品圖片待更新'}
          </p>
        </div>
      )}
    </div>
  );
}

// ==================================================
// HOME OXYGEN PRODUCT
// ==================================================

export default function HomeOxygenProduct({
  product,
}: {
  product: PetHomeOxyProduct;
}) {
  return (
    <section
      id="home-oxygen"
      aria-labelledby="home-oxygen-title"
      className="
        scroll-mt-36
        border-y border-[#DCE5DF]
        bg-white
        py-12 sm:py-16 lg:py-20
        font-sans
      "
    >
      <div
        className="
          grid items-center
          gap-8
          md:grid-cols-2 md:gap-12
          lg:gap-16
        "
      >
        {/* ==========================================
            PRODUCT IMAGE
        ========================================== */}

        <HomeOxygenVisual
          image={product.images[0]}
          className="aspect-[5/4]"
        />

        {/* ==========================================
            PRODUCT INFORMATION
        ========================================== */}

        <div>

          <div className="flex items-center gap-3">

            <span
              aria-hidden="true"
              className="h-px w-7 bg-[#557D6C]"
            />

            <p
              className="
                text-[11px] font-semibold uppercase
                tracking-[0.2em]
                text-[#557D6C]
                sm:text-xs
              "
            >
              Home Pet Oxygen Chamber
            </p>

          </div>

          <h2
            id="home-oxygen-title"
            className="
              mt-5
              text-[30px] font-semibold
              leading-[1.35] tracking-tight
              text-[#0C3028]
              sm:text-[36px]
              lg:text-[42px]
            "
          >
            {product.name}
          </h2>

          <p
            className="
              mt-6 text-base
              leading-[1.95]
              text-[#64736B]
              sm:text-[17px]
            "
          >
            {product.description}
          </p>

          {/* PRODUCT DETAIL LINK */}

          <Link
            href={product.href}
            className="
              group mt-8
              inline-flex min-h-12
              items-center justify-center gap-5
              rounded-sm
              border border-[#0C3028]
              px-6 py-3.5
              text-sm font-semibold
              text-[#0C3028]
              transition-colors duration-200
              hover:bg-[#0C3028]
              hover:text-white
            "
          >
            {IS_CHINA ? '查看产品详情' : '查看產品詳情'}

            <ArrowRightIcon
              aria-hidden="true"
              className="
                h-5 w-5
                transition-transform duration-200
                group-hover:translate-x-1
                motion-reduce:transform-none
              "
            />
          </Link>

        </div>
      </div>
    </section>
  );
}