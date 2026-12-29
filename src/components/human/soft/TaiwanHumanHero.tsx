'use client';

import Image from 'next/image';
import { useState } from 'react';

import {
  HUMAN_SOFT_CONTENT,
  HUMAN_SOFT_IMAGES,
} from '@/data/regional/products/human-soft';

const CONFIGURATIONS = [
  {
    model: '1V1',
    name: '一拖一配置',
    image: HUMAN_SOFT_IMAGES.cover,
    description: '一台獨立主機搭配一座氧艙，適合單一使用空間。',
  },
  {
    model: '1V2',
    name: '一拖二配置',
    image: HUMAN_SOFT_IMAGES.dual,
    description: '一台獨立主機搭配兩座氧艙，提供商業場域更多配置彈性。',
  },
];

export default function TaiwanHumanHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const configuration = CONFIGURATIONS[activeIndex];

  return (
    <section className="pt-8 sm:pt-12 lg:pt-16">

      <div className="
        grid grid-cols-1 items-center gap-8
        lg:grid-cols-[1.15fr_0.85fr]
        lg:gap-12 xl:gap-16
      ">

        {/* PRODUCT IMAGE */}

        <div className="min-w-0">

          <div className="
            relative aspect-[3/2] w-full
            overflow-hidden rounded-2xl
            bg-[#F5F7F5]
          ">
            <Image
              src={configuration.image}
              alt={`BDB 人用微壓氧艙 ${configuration.name}`}
              fill
              quality={90}
              priority={activeIndex === 0}
              sizes="(max-width: 1023px) 100vw, 55vw"
              className="object-contain p-3 sm:p-5"
            />
          </div>

          <p
            aria-live="polite"
            className="mt-3 text-center text-xs tracking-wider text-[#64736B]"
          >
            {configuration.model} / {configuration.name}
          </p>

        </div>

        {/* PRODUCT INFORMATION */}

        <div className="min-w-0">

          <p className="
            text-xs font-medium uppercase
            tracking-[0.2em] text-[#557D6C]
          ">
            BDB INTERNATIONAL
          </p>

          <h1 className="
            mt-4 text-3xl font-semibold
            leading-tight tracking-tight
            text-[#0C3028] sm:text-4xl xl:text-5xl
          ">
            人用微壓氧艙
          </h1>

          <p className="mt-3 text-sm font-medium tracking-wide text-[#557D6C]">
            Mild Hyperbaric Oxygen Chamber
          </p>

          <p className="mt-6 text-base leading-8 text-[#64736B]">
            整合獨立水冷空調、人體工學躺椅、智慧控制與多重安全設計，
            兼顧日常健康管理、使用舒適性及商業空間配置需求。
          </p>

          {/* CONFIGURATION SELECTOR */}

          <div className="mt-7">

            <p className="mb-3 text-sm font-semibold text-[#0C3028]">
              選擇設備配置
            </p>

            <div
              role="group"
              aria-label="設備配置"
              className="grid grid-cols-2 gap-3"
            >

              {CONFIGURATIONS.map((item, index) => (
                <button
                  key={item.model}
                  type="button"
                  aria-pressed={activeIndex === index}
                  onClick={() => setActiveIndex(index)}
                  className={`
                    rounded-lg border px-4 py-4
                    text-left transition-colors duration-200
                    focus-visible:outline
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-[#557D6C]
                    ${
                      activeIndex === index
                        ? 'border-[#557D6C] bg-[#E8F1EB]'
                        : 'border-[#DCE5DF] bg-white hover:bg-[#F7F9F7]'
                    }
                  `}
                >
                  <span className="block text-xl font-semibold text-[#0C3028]">
                    {item.model}
                  </span>

                  <span className="mt-1 block text-sm text-[#64736B]">
                    {item.name}
                  </span>
                </button>
              ))}

            </div>

            <p
              aria-live="polite"
              className="mt-3 min-h-[48px] text-sm leading-6 text-[#64736B]"
            >
              {configuration.description}
            </p>

          </div>

          {/* ACTIONS */}

          <div className="mt-6 flex flex-wrap gap-3">

            <a
              href="#product-design"
              className="
                inline-flex items-center gap-4
                rounded-md bg-[#0C3028]
                px-5 py-3 text-sm font-medium
                text-white transition-colors
                hover:bg-[#21483C]
              "
            >
              探索設備設計
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="#specifications"
              className="
                inline-flex items-center
                rounded-md border border-[#DCE5DF]
                px-5 py-3 text-sm font-medium
                text-[#0C3028] transition-colors
                hover:bg-[#F5F7F5]
              "
            >
              查看技術規格
            </a>

          </div>

        </div>

      </div>

      {/* KEY SPECIFICATIONS */}

      <div className="
        mt-8 grid grid-cols-3
        divide-x divide-[#DCE5DF]
        border-y border-[#DCE5DF]
        sm:mt-10
      ">

        {HUMAN_SOFT_CONTENT.hero.metrics.map((metric) => (
          <div
            key={metric.label}
            className="px-2 py-6 text-center sm:px-5 sm:py-8"
          >
            <p className="
              whitespace-nowrap font-semibold
              tabular-nums text-[#0C3028]
              text-base sm:text-2xl lg:text-3xl
            ">
              {metric.value}
            </p>

            <p className="mt-2 text-xs leading-5 text-[#64736B] sm:text-sm">
              {metric.label}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}
