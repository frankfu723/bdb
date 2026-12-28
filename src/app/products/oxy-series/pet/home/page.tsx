import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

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

// ==================================================
// METADATA
// ==================================================

export const metadata: Metadata = {
  title: '家用宠物氧舱｜上海硕电电子科技有限公司',

  description:
    '上海硕电家用宠物氧舱，集成分子筛制氧、双路雾化及石墨烯远红外功能，为家庭宠物照护提供多功能设备选择。',

  robots: {
    index: false,
    follow: true,
  },
};

// ==================================================
// CONTROL PANEL
// ==================================================

const CONTROLS = [
  {
    title: '制氧',
    en: 'Oxygen Generation',
    description:
      '控制分子筛制氧模块，为舱内提供富氧环境。',
  },
  {
    title: '左雾化',
    en: 'Left Nebulization',
    description:
      '控制左侧雾化模块，实现对应的雾化功能。',
  },
  {
    title: '右雾化',
    en: 'Right Nebulization',
    description:
      '控制右侧雾化模块，实现对应的雾化功能。',
  },
  {
    title: '红外',
    en: 'Far-Infrared',
    description:
      '控制石墨烯远红外功能模块。',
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
    value: '常压',
    label: '运行方式',
  },
  {
    value: '80 W',
    label: '设备功率',
  },
  {
    value: '双路',
    label: '雾化系统',
  },
  {
    value: '石墨烯',
    label: '远红外模块',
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

  // 中国版限定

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
          aria-label="当前位置"
          className="
            flex flex-wrap items-center gap-3
            pt-8 text-[13px] text-[#64736B]
          "
        >
          <Link href="/" className="hover:text-[#0C3028]">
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

            <p className="mt-3 text-center text-xs leading-relaxed text-[#74857A]">
              产品外观效果图，具体结构及配置以实物为准。
            </p>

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
              SOARTECH / PET OXYGEN SYSTEMS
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
              多功能宠物健康护理设备
            </h2>

            <p className="mt-5 text-base leading-[1.95] text-[#64736B]">
              {product.detailDescription ?? product.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <Link
                href={COMPANY_CONTENT.contactHref}
                className="
                  inline-flex min-h-12 items-center
                  justify-between gap-6 rounded-sm
                  bg-[#0C3028] px-6 py-3.5
                  text-sm font-semibold text-white
                  transition-colors hover:bg-[#285344]
                "
              >
                咨询产品信息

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
                查看技术规格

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
          aria-label="产品主要参数"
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
            description="四键式集成控制设计，清晰区分制氧、左右雾化及红外功能，配合状态指示灯，便于识别各功能模块。"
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

          <p className="mt-5 text-xs leading-[1.8] text-[#64736B]">
            图片为操作面板外观效果图。具体按键操作逻辑、
            状态指示灯定义及功能使用条件以正式产品说明书为准。
          </p>

        </section>

        {/* ==========================================
            APPLICATIONS
        ========================================== */}

        <section className="py-16 md:py-20">

          <SectionHeading
            title="应用领域"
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

        <section
          id="specifications"
          className="scroll-mt-36 border-t border-[#DCE5DF] py-12 md:py-16"
        >

          <SectionHeading
            title="技术规格"
            en="Technical Specifications"
          />

          <div
            className="
              mt-8 overflow-hidden
              rounded-md border border-[#DCE5DF]
            "
          >
            <table className="w-full border-collapse text-left">

              <thead>
                <tr className="bg-[#0C3028] text-white">

                  <th
                    scope="col"
                    className="w-[40%] px-5 py-4 text-sm font-medium"
                  >
                    规格项目
                  </th>

                  <th
                    scope="col"
                    className="px-5 py-4 text-sm font-medium"
                  >
                    产品参数
                  </th>

                </tr>
              </thead>

              <tbody>
                {product.specifications.map((spec) => (
                  <tr
                    key={spec.label}
                    className="border-b border-[#DCE5DF] last:border-b-0"
                  >
                    <th
                      scope="row"
                      className="
                        bg-[#F6F8F6] px-5 py-4
                        text-sm font-medium text-[#0C3028]
                      "
                    >
                      {spec.label}
                    </th>

                    <td className="px-5 py-4 text-sm leading-relaxed text-[#64736B]">
                      {spec.value ?? '请咨询'}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#64736B]">
            氧浓度为产品资料标称上限，实际性能与测试条件、
            使用环境及设备配置有关，不作为治疗目标。
            具体参数以正式技术资料及产品说明书为准。
          </p>

          {/* SAFETY INFORMATION */}

          <aside
            className="
              mt-6 rounded-md border
              border-[#DCE5DF] bg-[#F6F8F6]
              px-6 py-5
            "
          >
            <h3 className="text-sm font-semibold text-[#0C3028]">
              使用注意事项
            </h3>

            <p className="mt-3 text-xs leading-[1.9] text-[#64736B]">
              本产品为常压设备，不属于高压氧舱。
              请遵循产品说明书及兽医指导，使用期间应有人观察，
              远离明火及热源。不得自行雾化消毒液、精油或药物。
              本产品不能替代专业兽医诊疗或紧急救治。
            </p>

          </aside>
        </section>

        {/* ==========================================
            BACK TO COLLECTION
        ========================================== */}

        <div className="flex justify-center">

          <Link
            href="/products/oxy-series/pet#home-oxygen"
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

            返回宠物氧舱产品系列
          </Link>

        </div>

      </div>
    </div>
  );
}