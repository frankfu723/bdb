import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

import {
  ArrowLeftIcon,
} from '@heroicons/react/24/outline';

import PageHeader from '@/components/PageHeader';

import {
  PET_HOME_OXY,
} from '@/data/regional/products/pet-home-oxy';

import {
  HomeOxygenVisual,
} from '../HomeOxygenProduct';

// ==================================================
// METADATA
// ==================================================

export const metadata: Metadata = {
  title: '家用宠物氧舱｜硕电 Soartech',

  description:
    '硕电 Soartech 家用宠物氧舱产品介绍、功能及技术规格。',

  // 正式产品资料补齐后再开放索引
  robots: {
    index: false,
    follow: true,
  },
};

// ==================================================
// PAGE
// ==================================================

export default function HomePetOxygenPage() {
  const product = PET_HOME_OXY;

  // 中国版限定产品
  if (!product) {
    notFound();
  }

  return (
    <div className="w-full bg-white font-sans">

      <div className="mx-auto max-w-6xl px-6 pb-20">

        {/* ==========================================
            BREADCRUMB
        ========================================== */}

        <nav
          aria-label="当前位置"
          className="
            flex flex-wrap items-center
            gap-3 pt-8
            text-[13px]
            text-[#64736B]
          "
        >
          <Link
            href="/"
            className="hover:text-[#0C3028]"
          >
            首页
          </Link>

          <span aria-hidden="true">/</span>

          <Link
            href="/products/oxy-series/pet"
            className="hover:text-[#0C3028]"
          >
            宠物氧舱
          </Link>

          <span aria-hidden="true">/</span>

          <span
            aria-current="page"
            className="font-medium text-[#0C3028]"
          >
            {product.name}
          </span>
        </nav>

        {/* ==========================================
            PAGE HEADER
        ========================================== */}

        <section className="pt-12 md:pt-16">

          <PageHeader
            title={product.name}
            subtitle={product.en}
          />

        </section>

        {/* ==========================================
            PRODUCT OVERVIEW
        ========================================== */}

        <section
          className="
            mt-12 grid items-center
            gap-8
            md:grid-cols-2
            md:gap-12 lg:gap-16
          "
        >
          {/* PRODUCT IMAGE */}

          <div>

            <HomeOxygenVisual
              image={product.images[0]}
              className="aspect-[5/4]"
              priority
            />

            {/* ADDITIONAL PRODUCT IMAGES */}

            {product.images.length > 1 && (
              <div className="mt-4 grid grid-cols-3 gap-3">

                {product.images.slice(1).map((image) => (
                  <div
                    key={image.src}
                    className="
                      relative aspect-square
                      overflow-hidden rounded-md
                      border border-[#DCE5DF]
                      bg-[#F6F8F6]
                    "
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      quality={90}
                      sizes="(max-width: 767px) 33vw, 160px"
                      className="object-contain p-2"
                    />
                  </div>
                ))}

              </div>
            )}

          </div>

          {/* PRODUCT DESCRIPTION */}

          <div>

            <h2
              className="
                text-[28px] font-semibold
                tracking-tight text-[#0C3028]
                sm:text-[34px]
              "
            >
              产品介绍
            </h2>

            <p
              className="
                mt-6 text-base
                leading-[1.95]
                text-[#64736B]
                sm:text-[17px]
              "
            >
              {
                product.detailDescription
                ?? product.description
              }
            </p>

            <a
              href="#specifications"
              className="
                mt-8 inline-flex
                min-h-12 items-center
                justify-center rounded-sm
                border border-[#0C3028]
                px-6 py-3
                text-sm font-semibold
                text-[#0C3028]
                transition-colors
                hover:bg-[#0C3028]
                hover:text-white
              "
            >
              查看技术规格
            </a>

          </div>
        </section>

        {/* ==========================================
            PRODUCT FEATURES
        ========================================== */}

        <section
          className="
            mt-16 border-t
            border-[#DCE5DF]
            pt-12 md:mt-20 md:pt-16
          "
        >

          <h2
            className="
              text-[28px] font-semibold
              tracking-tight text-[#0C3028]
              sm:text-[34px]
            "
          >
            产品功能
          </h2>

          {product.features.length > 0 ? (

            <div
              className="
                mt-8 grid grid-cols-1
                gap-5
                sm:grid-cols-2 lg:grid-cols-3
              "
            >
              {product.features.map((feature) => (

                <article
                  key={feature.title}
                  className="
                    rounded-md
                    border border-[#DCE5DF]
                    bg-[#F6F8F6]
                    p-6
                  "
                >

                  <h3
                    className="
                      text-lg font-semibold
                      text-[#0C3028]
                    "
                  >
                    {feature.title}
                  </h3>

                  <p
                    className="
                      mt-3 text-sm
                      leading-[1.9]
                      text-[#64736B]
                    "
                  >
                    {feature.description}
                  </p>

                </article>

              ))}
            </div>

          ) : (

            <div
              className="
                mt-6 rounded-md
                border border-[#DCE5DF]
                bg-[#F6F8F6]
                px-6 py-10
                text-center
                text-sm text-[#64736B]
              "
            >
              产品功能资料待更新。
            </div>

          )}

        </section>

        {/* ==========================================
            TECHNICAL SPECIFICATIONS
        ========================================== */}

        <section
          id="specifications"
          className="
            mt-16 scroll-mt-36
            border-t border-[#DCE5DF]
            pt-12 md:mt-20 md:pt-16
          "
        >

          <h2
            className="
              text-[28px] font-semibold
              tracking-tight text-[#0C3028]
              sm:text-[34px]
            "
          >
            技术规格
          </h2>

          <div
            className="
              mt-8 overflow-hidden
              rounded-md border border-[#DCE5DF]
            "
          >
            <table className="w-full border-collapse text-left">

              <thead>
                <tr className="bg-[#0C3028]">

                  <th
                    scope="col"
                    className="
                      w-[40%] px-5 py-4
                      text-sm font-medium text-white
                      sm:w-[35%] sm:px-7
                    "
                  >
                    规格项目
                  </th>

                  <th
                    scope="col"
                    className="
                      px-5 py-4
                      text-sm font-medium text-white
                      sm:px-7
                    "
                  >
                    产品参数
                  </th>

                </tr>
              </thead>

              <tbody>
                {product.specifications.map((spec) => (

                  <tr
                    key={spec.label}
                    className="
                      border-b border-[#DCE5DF]
                      last:border-b-0
                    "
                  >

                    <th
                      scope="row"
                      className="
                        bg-[#F6F8F6]
                        px-5 py-5
                        text-sm font-medium
                        text-[#0C3028]
                        sm:px-7
                      "
                    >
                      {spec.label}
                    </th>

                    <td
                      className="
                        px-5 py-5
                        text-sm text-[#64736B]
                        sm:px-7
                      "
                    >
                      {spec.value ?? '待更新'}
                    </td>

                  </tr>

                ))}
              </tbody>

            </table>
          </div>

          <p
            className="
              mt-4 text-sm
              leading-relaxed text-[#64736B]
            "
          >
            具体产品参数以正式技术资料为准。
          </p>

        </section>

        {/* ==========================================
            BACK TO PRODUCT COLLECTION
        ========================================== */}

        <div
          className="
            mt-16 flex justify-center
            border-t border-[#DCE5DF]
            pt-10
          "
        >

          <Link
            href="/products/oxy-series/pet#home-oxygen"
            className="
              group inline-flex items-center gap-3
              text-sm font-semibold text-[#0C3028]
              transition-colors
              hover:text-[#557D6C]
            "
          >
            <ArrowLeftIcon
              aria-hidden="true"
              className="
                h-4 w-4
                transition-transform duration-200
                group-hover:-translate-x-1
                motion-reduce:transform-none
              "
            />

            返回宠物氧舱产品系列
          </Link>

        </div>

      </div>

    </div>
  );
}