import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

import {
  ArrowRightIcon,
  TagIcon,
} from '@heroicons/react/24/outline';

import { COMPANY_NAME } from '@/config/site';

import {
  LIVESTOCK_EAR_TAG,
} from '@/data/regional/products/livestock';

import ProductCarousel from '@/components/ProductCarousel';

// ==================================================
// SEO METADATA
// ==================================================

export const metadata: Metadata = {
  title: `畜牧业电子耳标｜${COMPANY_NAME}`,

  description: '畜牧业 RFID 电子耳标产品介绍与咨询。',

  robots: {
    index: false,
    follow: true,
  },
};

// ==================================================
// LIVESTOCK PAGE
// ==================================================

export default function LivestockPage() {
  if (!LIVESTOCK_EAR_TAG) {
    notFound();
  }

  const product = LIVESTOCK_EAR_TAG;

  return (
    <div className="bg-white font-sans text-[#33443D]">

      <section className="mx-auto max-w-7xl px-6 py-14 sm:px-8 sm:py-20 lg:px-12">

        <nav
          aria-label="当前位置"
          className="mb-8 flex flex-wrap items-center gap-3 text-xs text-[#64736B]"
        >

          <Link href="/">首页</Link>

          <span aria-hidden="true">/</span>

          <Link href="/#chip-products">
            RFID 产品
          </Link>

          <span aria-hidden="true">/</span>

          <span
            aria-current="page"
            className="text-[#0C3028]"
          >
            {product.title}
          </span>

        </nav>

        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">

          {/* PRODUCT IMAGE */}

          {product.images.length > 0 ? (
            <ProductCarousel
              images={product.images}
              title={product.title}
              className="aspect-[3/2]"
              priority
            />
          ) : (
            <div className="flex aspect-[3/2] flex-col items-center justify-center gap-4 rounded-md border border-[#DCE5DF] bg-[#F5F8F6] text-[#557D6C]">

              <TagIcon
                aria-hidden="true"
                className="h-16 w-16"
              />

              <span className="text-sm">
                产品图片待更新
              </span>

            </div>
          )}

          {/* PRODUCT INFORMATION */}

          <div className="min-w-0">

            <p className="text-xs font-semibold tracking-[0.16em] text-[#557D6C]">
              RFID / LIVESTOCK IDENTIFICATION
            </p>

            <h1 className="mt-4 text-3xl font-semibold leading-tight text-[#0C3028] sm:text-4xl">
              {product.title}
            </h1>

            <p className="mt-3 text-base text-[#64736B]">
              {product.en}
            </p>

            <p className="mt-6 text-base leading-8 text-[#33443D]">
              {product.desc}
            </p>

            <p className="mt-5 text-sm leading-7 text-[#64736B]">
              具体型号、适用范围及技术参数正在整理，请联系我们获取产品信息。
            </p>

            <Link
              href="/#contact"
              className="mt-7 inline-flex items-center gap-5 rounded-sm bg-[#0C3028] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#245344]"
            >

              咨询产品信息

              <ArrowRightIcon
                aria-hidden="true"
                className="h-4 w-4"
              />

            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}
