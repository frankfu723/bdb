import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { IS_CHINA, SITE_INDEXABLE } from '@/config/site';

const t = (tw: string, cn: string) =>
  IS_CHINA ? cn : tw;

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloudIcon,
  BeakerIcon,
  SunIcon,
  EyeIcon,
  AdjustmentsHorizontalIcon,
  CubeIcon,
} from '@heroicons/react/24/outline';

import ProductCarousel from '@/components/ProductCarousel';

import { PET_HOME_OXY } from '@/data/regional/products/pet-home-oxy';
import { COMPANY_CONTENT } from '@/data/regional/company';

import TechnicalSpecifications from '@/components/products/TechnicalSpecifications';

import {
  getHomeOxygenSpecGroups,
} from '@/data/regional/products/oxygen-specifications';

// ==================================================
// METADATA
// ==================================================

export const metadata: Metadata = {
  title: t('家用寵物氧艙｜BDB International', '家用宠物氧舱｜上海硕电电子科技有限公司'),

  description:
    t('寶的寶家用寵物氧艙，結合常壓艙體、分子篩製氧、雙路霧化及石墨烯遠紅外模組，提供居家寵物照護設備選擇。', '上海硕电家用宠物氧舱，集成分子筛制氧、双路雾化及石墨烯远红外功能，为家庭宠物照护提供多功能设备选择。'),

  robots: {
    index: IS_CHINA ? false : SITE_INDEXABLE,
    follow: true,
  },
};

// ==================================================
// CONTROL PANEL
// ==================================================

const CONTROLS = [
  {
    title: t('製氧', '制氧'),
    en: 'Oxygen Generation',
    description:
      t('控制分子篩製氧模組，提供艙內氧氣供應功能。', '控制分子筛制氧模块，为舱内提供富氧环境。'),
  },
  {
    title: t('左霧化', '左雾化'),
    en: 'Left Nebulization',
    description:
      t('控制左側霧化模組。', '控制左侧雾化模块，实现对应的雾化功能。'),
  },
  {
    title: t('右霧化', '右雾化'),
    en: 'Right Nebulization',
    description:
      t('控制右側霧化模組。', '控制右侧雾化模块，实现对应的雾化功能。'),
  },
  {
    title: t('遠紅外', '红外'),
    en: 'Far-Infrared',
    description:
      t('控制石墨烯遠紅外功能模組。', '控制石墨烯远红外功能模块。'),
  },
];

// ==================================================
// FEATURE ICONS
// ==================================================

const FEATURE_ICONS = [
  CloudIcon,
  BeakerIcon,
  SunIcon,
  EyeIcon,
  AdjustmentsHorizontalIcon,
  CubeIcon,
];

// ==================================================
// KEY PARAMETERS
// ==================================================

const KEY_PARAMETERS = [
  {
    value: t('常壓', '常压'),
    label: t('運行方式', '运行方式'),
  },
  {
    value: '80 W',
    label: t('設備功率', '设备功率'),
  },
  {
    value: t('雙路', '双路'),
    label: t('霧化系統', '雾化系统'),
  },
  {
    value: '石墨烯',
    label: t('遠紅外模組', '远红外模块'),
  },
];

// ==================================================
// SHARED COMPONENTS
// ==================================================

function SectionHeading({
  title,
  en,
  description,
}: {
  title: string;
  en: string;
  description?: string;
}) {
  return (
    <div>
      <p
        className="
          text-[11px] font-medium uppercase
          tracking-[0.2em] text-[#557D6C]
          sm:text-xs
        "
      >
        {en}
      </p>

      <h2
        className="
          mt-3 text-[28px] font-semibold
          tracking-tight text-[#0C3028]
          sm:text-[36px]
        "
      >
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-3xl text-base leading-[1.9] text-[#64736B]">
          {description}
        </p>
      )}
    </div>
  );
}

// ==================================================
// PAGE
// ==================================================

export default function HomePetOxygenPage() {
  const product = PET_HOME_OXY;

  if (!product) {
    notFound();
  }

  const controlImage = product.images.find((image) =>
    image.src.endsWith('/pet-home-control.webp')
  );

  return (
    <div className="w-full bg-white font-sans">

      <div className="mx-auto max-w-7xl px-6 pb-20 sm:px-8 lg:px-12">

        {/* ==========================================
            BREADCRUMB
        ========================================== */}

        <nav
          aria-label={t('目前位置', '当前位置')}
          className="
            flex flex-wrap items-center gap-3
            pt-8 text-[13px] text-[#64736B]
          "
        >
          <Link href="/" className="hover:text-[#0C3028]">
            {t('首頁', '首页')}
          </Link>

          <span aria-hidden="true">/</span>

          <Link
            href="/products/oxy-series/pet"
            className="hover:text-[#0C3028]"
          >
            {t('寵物高壓氧艙', '宠物氧舱')}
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
            PRODUCT HERO
        ========================================== */}

        <section
          className="
            grid items-center gap-10
            py-12 md:grid-cols-[1.15fr_1fr]
            md:gap-12 md:py-16 lg:gap-16
          "
        >
          {/* PRODUCT CAROUSEL */}

          <div className="min-w-0">

            {product.images.length > 0 && (
              <ProductCarousel
                images={product.images.map((image) => image.src)}
                title={product.name}
                className="aspect-[3/2]"
                sizes="(max-width: 767px) 100vw, 55vw"
                priority
              />
            )}

          </div>

          {/* PRODUCT INTRODUCTION */}

          <div className="min-w-0">

            <p
              className="
                text-[11px] font-medium uppercase
                tracking-[0.2em] text-[#557D6C]
                sm:text-xs
              "
            >
              {t('BDB INTERNATIONAL / PET OXYGEN SYSTEMS', 'SOARTECH / PET OXYGEN SYSTEMS')}
            </p>

            <h1
              className="
                mt-5 text-[38px] font-bold
                leading-tight tracking-tight
                text-[#0C3028]
                sm:text-[46px] lg:text-[52px]
              "
            >
              {product.name}
            </h1>

            <p className="mt-3 text-sm tracking-wide text-[#557D6C] sm:text-base">
              {product.en}
            </p>

            <h2
              className="
                mt-7 text-[21px] font-semibold
                leading-relaxed text-[#557D6C]
                sm:text-[25px]
              "
            >
              {t('多功能居家寵物照護設備', '多功能宠物健康护理设备')}
            </h2>

            <p className="mt-5 text-base leading-[1.95] text-[#64736B]">
              {product.detailDescription ?? product.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <Link
                href={IS_CHINA ? COMPANY_CONTENT.contactHref : "/customer-service#contact"}
                className="
                  inline-flex min-h-12 items-center
                  justify-between gap-6 rounded-sm
                  bg-[#0C3028] px-6 py-3.5
                  text-sm font-semibold text-white
                  transition-colors hover:bg-[#285344]
                "
              >
                {t('產品諮詢', '咨询产品信息')}
                <ArrowUpRightIcon
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </Link>

              <a
                href="#specifications"
                className="
                  inline-flex min-h-12 items-center
                  justify-between gap-5 rounded-sm
                  border border-[#0C3028]
                  px-6 py-3.5 text-sm font-semibold
                  text-[#0C3028] transition-colors
                  hover:bg-[#EFF4F0]
                "
              >
                {t('查看技術規格', '查看技术规格')}
                <ArrowRightIcon
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </a>

            </div>

          </div>
        </section>

        {/* ==========================================
            KEY PARAMETERS
        ========================================== */}

        <section
          aria-label={t('產品主要規格', '产品主要参数')}
          className="
            grid grid-cols-2 gap-px
            overflow-hidden border
            border-[#DCE5DF] bg-[#DCE5DF]
            sm:grid-cols-4
          "
        >
          {KEY_PARAMETERS.map((item) => (
            <div
              key={item.label}
              className="bg-[#F6F8F6] px-4 py-7 text-center"
            >
              <p
                className="
                  text-2xl font-semibold
                  tracking-tight text-[#0C3028]
                  sm:text-3xl
                "
              >
                {item.value}
              </p>

              <p className="mt-2 text-sm text-[#64736B]">
                {item.label}
              </p>
            </div>
          ))}
        </section>

        {/* ==========================================
            CORE FEATURES
        ========================================== */}

        <section className="py-16 md:py-20">

          <SectionHeading
            title="核心功能"
            en="Product Features"
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {product.features.map((feature, index) => {
              const Icon = FEATURE_ICONS[index] ?? CubeIcon;

              return (
                <article
                  key={feature.title}
                  className="
                    rounded-md border border-[#DCE5DF]
                    bg-[#F6F8F6] p-6 sm:p-7
                  "
                >
                  <Icon
                    aria-hidden="true"
                    className="h-8 w-8 stroke-[1.4] text-[#557D6C]"
                  />

                  <h3 className="mt-5 text-lg font-semibold text-[#0C3028]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.9] text-[#64736B]">
                    {feature.description}
                  </p>

                </article>
              );
            })}

          </div>
        </section>

        {/* ==========================================
            CONTROL PANEL
        ========================================== */}

        <section
          id="control-panel"
          className="
            scroll-mt-36 rounded-lg
            bg-[#EFF4F0] px-6 py-10
            sm:px-8 md:py-12 lg:px-10
          "
        >
          <SectionHeading
            title="功能控制面板"
            en="Control Interface"
            description={t('四鍵式整合控制設計，清楚區分製氧、左右霧化及遠紅外功能，搭配狀態指示燈，便於辨識各功能模組。', '四键式集成控制设计，清晰区分制氧、左右雾化及红外功能，配合状态指示灯，便于识别各功能模块。')}
          />

          <div
            className="
              mt-8 grid items-center gap-8
              lg:grid-cols-[1.05fr_1fr]
              lg:gap-10
            "
          >

            {/* CONTROL PANEL IMAGE */}

            {controlImage && (
              <div
                className="
                  relative aspect-[3/2]
                  w-full overflow-hidden rounded-md
                  border border-[#DCE5DF] bg-white
                "
              >
                <Image
                  src={controlImage.src}
                  alt={controlImage.alt}
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>
            )}

            {/* BUTTON EXPLANATIONS */}

            <div className="grid gap-3 sm:grid-cols-2">

              {CONTROLS.map((control) => (
                <article
                  key={control.title}
                  className="
                    min-w-0 rounded-md
                    border border-[#DCE5DF]
                    bg-white p-5
                  "
                >
                  <div className="flex items-center gap-3">

                    {/* CONTROL BUTTON VISUAL */}

                    <span
                      aria-hidden="true"
                      className="
                        flex h-7 w-8 shrink-0
                        items-center justify-center
                        rounded bg-[#343A38]
                      "
                    >
                      <span className="h-4 w-5 rounded-full bg-[#008B50]" />
                    </span>

                    <h3 className="text-lg font-semibold text-[#0C3028]">
                      {control.title}
                    </h3>

                  </div>

                  <p className="mt-3 text-[11px] font-medium uppercase tracking-wide text-[#557D6C]">
                    {control.en}
                  </p>

                  <p className="mt-3 text-sm leading-[1.85] text-[#64736B]">
                    {control.description}
                  </p>

                </article>
              ))}

            </div>
          </div>

        </section>

        {/* ==========================================
            APPLICATIONS
        ========================================== */}

        <section className="py-16 md:py-20">

          <SectionHeading
            title={t('應用領域', '应用领域')}
            en="Applications"
          />

          <div className="mt-8 grid gap-7 md:grid-cols-3 md:gap-10">

            {product.applications.map((application) => (
              <article
                key={application.title}
                className="border-l-2 border-[#91B6A7] pl-5"
              >
                <h3 className="text-lg font-semibold text-[#0C3028]">
                  {application.title}
                </h3>

                <p className="mt-3 text-sm leading-[1.9] text-[#64736B]">
                  {application.description}
                </p>
              </article>
            ))}

          </div>
        </section>

        {/* ==========================================
            TECHNICAL SPECIFICATIONS
        ========================================== */}

        <div className="mt-10 md:mt-14">

          <TechnicalSpecifications
            id="specifications"
            groups={getHomeOxygenSpecGroups(
              product.specifications,
            )}
          />

        </div>

        {/* ==========================================
            BACK TO COLLECTION
        ========================================== */}

        <div className="flex justify-center">

          <Link
            href={IS_CHINA ? "/products/oxy-series/pet#home-oxygen" : "/products/oxy-series/pet#professional-oxygen"}
            className="
              group inline-flex items-center gap-3
              text-sm font-semibold text-[#557D6C]
              transition-colors hover:text-[#0C3028]
            "
          >
            <ArrowLeftIcon
              aria-hidden="true"
              className="
                h-4 w-4 transition-transform
                group-hover:-translate-x-1
                motion-reduce:transform-none
              "
            />

            {t('探索寵物高壓氧艙', '返回宠物氧舱产品系列')}
          </Link>

        </div>

      </div>
    </div>
  );
}