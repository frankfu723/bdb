import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

import {
  ArrowLeftIcon,
} from '@heroicons/react/24/outline';

import { COMPANY_NAME } from '@/config/site';

import {
  PET_GLASS_TUBE,
} from '@/data/regional/products/pet-chip';

import GlassTubeVisual from '../GlassTubeVisual';

// ==================================================
// SEO METADATA
// ==================================================

export const metadata: Metadata = {
  title: `宠物玻璃管｜RFID Glass Transponder｜${COMPANY_NAME}`,

  description:
    '硕电 RFID 宠物玻璃管产品介绍及相关技术规格。',

  // 正式資料補齊後再開放搜尋引擎索引
  robots: {
    index: false,
    follow: true,
  },
};

// ==================================================
// PAGE
// ==================================================

export default function GlassTubePage() {
  // 台灣版沒有此產品
  if (!PET_GLASS_TUBE) {
    notFound();
  }

  const product = PET_GLASS_TUBE;

  return (
    <main className="w-full overflow-hidden bg-white font-sans">

      {/* HERO / PRODUCT INTRODUCTION */}

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12">

        {/* BREADCRUMB */}

        <nav
          aria-label="当前位置"
          className="
            mb-10 flex flex-wrap items-center
            gap-3 text-xs text-gray-500
          "
        >

          <Link
            href="/"
            className="transition-colors hover:text-green-900"
          >
            首页
          </Link>

          <span aria-hidden="true">/</span>

          <Link
            href="/products/chip-series/pet"
            className="transition-colors hover:text-green-900"
          >
            宠物芯片
          </Link>

          <span aria-hidden="true">/</span>

          <span
            aria-current="page"
            className="font-medium text-green-900"
          >
            {product.name}
          </span>

        </nav>

        <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-14">

          {/* PRODUCT IMAGE */}

          <div className="lg:col-span-7">
            <GlassTubeVisual
              images={product.images}
              title={product.name}
              className="aspect-[5/4] sm:aspect-[6/4]"
              priority
            />
          </div>

          {/* PRODUCT INFORMATION */}

          <div className="lg:col-span-5">

            <p className="text-xs font-medium uppercase tracking-[0.18em] text-gray-500">
              SOARTECH / RFID SOLUTIONS
            </p>

            <h1 className="mt-5 text-3xl font-semibold tracking-wide text-green-900 sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            <p className="mt-4 text-lg text-gray-500">
              {product.en}
            </p>

            <div className="my-7 h-px w-14 bg-green-800/40" />

            <p className="text-base leading-8 text-gray-700 sm:text-lg">
              {product.detailDescription || product.description}
            </p>

            <Link
              href="#specifications"
              className="
                mt-8 inline-flex items-center
                justify-center rounded-sm
                bg-green-900 px-6 py-3.5
                text-sm font-semibold text-white
                transition-colors hover:bg-green-800
              "
            >
              查看技术规格
            </Link>

          </div>
        </div>
      </section>

      {/* TECHNICAL SPECIFICATIONS */}

      <section
        id="specifications"
        className="
          scroll-mt-28 bg-[#F7F9F7]
          py-16 sm:py-20
        "
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

          <div className="max-w-3xl">

            <p className="text-xs font-medium uppercase tracking-[0.18em] text-gray-500">
              TECHNICAL SPECIFICATIONS
            </p>

            <h2 className="mt-4 text-2xl font-semibold tracking-wide text-green-900 sm:text-3xl">
              产品技术规格
            </h2>

          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white">

            <table className="w-full border-collapse text-left">

              <thead>
                <tr className="border-b border-gray-200 bg-[#F7F9F7]">
                  <th
                    scope="col"
                    className="w-[40%] px-5 py-5 text-sm font-semibold text-green-900 sm:px-8"
                  >
                    规格项目
                  </th>

                  <th
                    scope="col"
                    className="px-5 py-5 text-sm font-semibold text-green-900 sm:px-8"
                  >
                    技术参数
                  </th>
                </tr>
              </thead>

              <tbody>
                {product.specifications.map((spec) => (
                  <tr
                    key={spec.label}
                    className="border-b border-gray-100 last:border-b-0"
                  >

                    <th
                      scope="row"
                      className="px-5 py-5 text-sm font-medium text-gray-700 sm:px-8 sm:text-base"
                    >
                      {spec.label}
                    </th>

                    <td className="px-5 py-5 text-sm text-gray-600 sm:px-8 sm:text-base">
                      {spec.value || '待更新'}
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

          </div>

          {product.specifications.some((spec) => !spec.value) && (
            <p className="mt-5 text-sm leading-7 text-gray-500">
              详细技术参数将在产品资料确认后更新。
            </p>
          )}

        </div>
      </section>

      {/* BACK TO PRODUCT COLLECTION */}

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12">

        <Link
          href="/products/chip-series/pet#glass-tube"
          className="
            group inline-flex items-center gap-3
            text-sm font-medium text-green-900
            transition-colors hover:text-green-700
          "
        >
          <ArrowLeftIcon
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:-translate-x-1"
          />

          返回宠物芯片产品系列
        </Link>

      </section>

    </main>
  );
}