import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

import {
  ArrowRightIcon,
} from '@heroicons/react/24/outline';

import {
  COMPANY_NAME,
  IS_CHINA,
  SITE_INDEXABLE,
} from '@/config/site';

import PageHeader from '@/components/PageHeader';
import { RfidCatalogFeature } from '@/components/products/RfidCatalogGrid';
import { CN_CATTLE_BOLUS, CN_RFID_ACCESSORIES_HREF } from '@/data/regional/products/cn-rfid-catalog';

import {
  LIVESTOCK_EAR_TAG,
  LIVESTOCK_MODELS,
  LIVESTOCK_APPLICATIONS,
  LIVESTOCK_CUSTOMIZATION,
} from '@/data/regional/products/livestock';

// ==================================================
// METADATA
// ==================================================

export const metadata: Metadata = {
  title: `畜牧业电子耳标｜RFID 动物身份识别｜${COMPANY_NAME}`,

  description:
    '硕电提供圆形耳标、牛用耳标、一体式耳标、UHF 羊用耳标及牛胃丸等动物识别产品，面向畜牧养殖、牲畜个体识别与信息追溯应用。',

  robots: {
    index:
      SITE_INDEXABLE &&
      Boolean(LIVESTOCK_EAR_TAG?.images.length),

    follow: SITE_INDEXABLE,
  },
};

// ==================================================
// PAGE
// ==================================================

export default function LivestockPage() {
  if (!LIVESTOCK_EAR_TAG) {
    notFound();
  }

  const product = LIVESTOCK_EAR_TAG;

  const coverImage = product.images[0];

  return (
    <main className="bg-white font-sans text-[#33443D]">

      <div className="mx-auto max-w-6xl px-6">

        {/* ==========================================
            PAGE HEADER
        ========================================== */}

        <section className="pb-12 pt-16 md:pb-16 md:pt-24">

          <PageHeader
            title={product.title}
            subtitle={product.en}
          />

        </section>

        {/* ==========================================
            PRODUCT OVERVIEW
        ========================================== */}

        <section
          className={`
            grid items-center gap-10 pb-14 md:pb-20
            ${
              coverImage
                ? 'lg:grid-cols-[1.15fr_1fr]'
                : 'mx-auto max-w-3xl text-center'
            }
          `}
        >

          {coverImage && (
            <div
              className="
                relative aspect-[4/3] w-full
                overflow-hidden rounded-lg
                bg-[#F5F7F5]
              "
            >
              <Image
                src={coverImage}
                alt="硕电畜牧业动物耳标产品系列"
                fill
                priority
                quality={95}
                sizes="(max-width: 1023px) 100vw, 600px"
                className="object-contain"
              />
            </div>
          )}

          <div>

            <h2
              className="
                text-3xl font-semibold
                leading-[1.4] tracking-tight
                text-[#0C3028]
                md:text-4xl
              "
            >
              精准识别，助力智慧养殖
            </h2>

            <p
              className="
                mt-5 text-[16px]
                leading-[1.95]
                text-[#64736B]
              "
            >
              面向现代畜牧养殖场景，硕电提供多样化动物耳标与 RFID
              识别产品，涵盖生猪、肉牛、奶牛及羊群等应用需求，
              为牲畜个体识别与数字化养殖管理提供产品支持。
            </p>

            <div
              className="
                mt-6 grid grid-cols-2 gap-3
                text-sm text-[#0C3028]
              "
            >
              {[
                '牲畜个体识别',
                '养殖档案管理',
                '畜牧信息追溯',
                '多样化产品定制',
              ].map((item) => (

                <div
                  key={item}
                  className="
                    flex items-center gap-2
                    border-l-2 border-[#91B6A7]
                    py-2 pl-3
                  "
                >
                  {item}
                </div>

              ))}
            </div>

            <div
              className={`
                mt-8 flex flex-wrap gap-3
                ${!coverImage ? 'justify-center' : ''}
              `}
            >

              <a
                href="#product-series"
                className="
                  inline-flex items-center
                  gap-4 rounded-sm
                  bg-[#0C3028] px-6 py-3.5
                  text-sm font-semibold text-white
                  transition-colors
                  hover:bg-[#245344]
                "
              >
                查看产品系列

                <ArrowRightIcon className="h-4 w-4" />
              </a>

              <Link
                href="/#contact"
                className="
                  inline-flex items-center
                  rounded-sm border border-[#0C3028]
                  px-6 py-3.5
                  text-sm font-semibold text-[#0C3028]
                  transition-colors
                  hover:bg-[#F1F5F2]
                "
              >
                咨询产品信息
              </Link>

            </div>

          </div>

        </section>

        {/* ==========================================
            PRODUCT SERIES
        ========================================== */}

        <section
          id="product-series"
          className="
            scroll-mt-28
            border-t border-[#E1E8E3]
            py-14 md:py-20
          "
        >

          <div className="mb-9">

            <h2
              className="
                text-3xl font-semibold
                text-[#0C3028] md:text-4xl
              "
            >
              产品系列
            </h2>

            <p className="mt-3 text-sm text-[#64736B]">
              涵盖圆形、标牌式、一体式及 UHF 电子耳标，
              满足不同畜牧养殖场景的识别需求。
            </p>

          </div>

          <div
            className="
              grid grid-cols-1 items-stretch
              gap-6 sm:grid-cols-2
              lg:grid-cols-3
            "
          >

            {LIVESTOCK_MODELS.map((item) => (

              <article
                key={item.model}
                className="
                  flex min-w-0 flex-col
                  overflow-hidden rounded-lg
                  border border-[#E1E8E3]
                  bg-white transition-colors
                  hover:border-[#91B6A7]
                "
              >

                {/* PRODUCT IMAGE */}

                {item.image && (
                  <div
                    className="
                      relative aspect-[4/3] w-full
                      bg-[#F5F7F5]
                    "
                  >
                    <Image
                      src={item.image}
                      alt={`${item.name} ${item.model}`}
                      fill
                      quality={90}
                      sizes="
                        (max-width: 639px) 100vw,
                        (max-width: 1023px) 50vw,
                        380px
                      "
                      className="object-contain"
                    />
                  </div>
                )}

                {/* PRODUCT INFORMATION */}

                <div className="flex flex-1 flex-col p-5 md:p-6">

                  <span
                    className="
                      text-xs font-semibold
                      tracking-wider text-[#557D6C]
                    "
                  >
                    {item.model}
                  </span>

                  <h3
                    className="
                      mt-2 text-xl font-semibold
                      leading-snug text-[#0C3028]
                    "
                  >
                    {item.name}
                  </h3>

                  <p className="mt-1 text-xs text-[#87978E]">
                    {item.en}
                  </p>

                  <p
                    className="
                      mb-5 mt-4 flex-1
                      text-sm leading-[1.85]
                      text-[#64736B]
                    "
                  >
                    {item.description}
                  </p>

                  {/* TECHNICAL DATA */}

                  <dl
                    className="
                      divide-y divide-[#E8EDE9]
                      border-t border-[#E1E8E3]
                    "
                  >

                    {item.specs.map((spec) => (

                      <div
                        key={spec.label}
                        className="
                          flex flex-wrap items-center
                          justify-between gap-x-3 gap-y-1
                          py-3 text-[13px]
                        "
                      >

                        <dt className="text-[#74857A]">
                          {spec.label}
                        </dt>

                        <dd
                          className="
                            text-right font-medium
                            text-[#0C3028]
                          "
                        >
                          {spec.value}
                        </dd>

                      </div>

                    ))}

                  </dl>

                </div>

              </article>

            ))}

          </div>

          <p
            className="
              mt-5 text-xs leading-7
              text-[#74857A]
            "
          >
            注：具体技术参数及 RFID 配置以实际选型和确认规格为准。
            E08 所列读取距离为产品参考值，
            实际读取效果受设备配置、安装方式及使用环境影响。
          </p>

        </section>

        {IS_CHINA && (
          <section id="rumen-bolus" className="scroll-mt-28 border-t border-[#E1E8E3] py-14 md:py-20">
            <h2 className="mb-8 text-3xl font-semibold text-[#0C3028] md:text-4xl">其他畜牧 RFID 标签</h2>
            <RfidCatalogFeature product={CN_CATTLE_BOLUS} />
            <Link
              href={`${CN_RFID_ACCESSORIES_HREF}#readers`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0C3028] hover:underline"
            >
              查看配套读取设备 <ArrowRightIcon aria-hidden="true" className="h-4 w-4" />
            </Link>
          </section>
        )}

        {/* ==========================================
            INDUSTRY APPLICATIONS
        ========================================== */}

        <section
          className="
            border-t border-[#E1E8E3]
            py-14 md:py-20
          "
        >

          <h2
            className="
              text-3xl font-semibold
              text-[#0C3028] md:text-4xl
            "
          >
            行业应用
          </h2>

          <p
            className="
              mt-3 max-w-3xl text-sm
              leading-7 text-[#64736B]
            "
          >
            搭配兼容的读取设备及养殖管理系统，
            为不同畜牧养殖场景提供个体识别与信息管理基础。
          </p>

          <div
            className="
              mt-8 grid grid-cols-1
              gap-6 md:grid-cols-3
            "
          >

            {LIVESTOCK_APPLICATIONS.map((item) => (

              <article
                key={item.title}
                className="
                  overflow-hidden rounded-lg
                  border border-[#E1E8E3]
                "
              >

                {item.image && (

                  <div
                    className="
                      relative aspect-[4/3]
                      overflow-hidden
                    "
                  >

                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 767px) 100vw, 370px"
                      className="object-cover"
                    />

                  </div>

                )}

                <div className="p-6">

                  <h3
                    className="
                      text-xl font-semibold
                      text-[#0C3028]
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      mt-1 text-xs text-[#87978E]
                    "
                  >
                    {item.en}
                  </p>

                  <p
                    className="
                      mt-3 text-sm leading-7
                      text-[#64736B]
                    "
                  >
                    {item.description}
                  </p>

                </div>

              </article>

            ))}

          </div>

        </section>

        {/* ==========================================
            CUSTOMIZATION
        ========================================== */}

        <section className="mb-16 md:mb-24">

          <div
            className="
              rounded-xl bg-[#F1F5F2]
              px-6 py-9 md:px-10 md:py-12
            "
          >

            <h2
              className="
                text-2xl font-semibold
                text-[#0C3028] md:text-3xl
              "
            >
              产品选型与定制
            </h2>

            <div
              className="
                mt-7 grid grid-cols-1
                gap-7 md:grid-cols-3
              "
            >

              {LIVESTOCK_CUSTOMIZATION.map((item) => (

                <div key={item.title}>

                  <h3
                    className="
                      text-base font-semibold
                      text-[#0C3028]
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      mt-3 text-sm leading-7
                      text-[#64736B]
                    "
                  >
                    {item.description}
                  </p>

                </div>

              ))}

            </div>

            <div
              className="
                mt-8 flex flex-wrap items-center
                justify-between gap-5
                border-t border-[#DCE5DF]
                pt-6
              "
            >

              <p className="text-sm text-[#64736B]">
                欢迎畜牧养殖企业、设备制造商及系统集成商咨询合作。
              </p>

              <Link
                href="/#contact"
                className="
                  inline-flex items-center gap-4
                  rounded-sm bg-[#0C3028]
                  px-6 py-3.5 text-sm
                  font-semibold text-white
                  transition-colors
                  hover:bg-[#245344]
                "
              >
                产品咨询与商务合作

                <ArrowRightIcon className="h-4 w-4" />
              </Link>

            </div>

          </div>

        </section>

      </div>

    </main>
  );
}