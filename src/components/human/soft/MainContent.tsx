'use client';

import Image from 'next/image';

type Highlight = {
  eyebrow: string;
  title: string;
  desc: string;
  image: string;
  alt: string;
};

const HIGHLIGHTS: Highlight[] = [
  {
    eyebrow: 'SMART CONTROL',
    title: '智慧控制系統',
    desc: '整合壓力、氧氣供應與溫度管理，操作邏輯清楚，讓現場人員能快速掌握設備運行狀態。',
    image: '/images/products/human/soft/control.jpg',
    alt: '智慧控制系統',
  },
  {
    eyebrow: 'WATER COOLING',
    title: '獨立水冷空調',
    desc: '專利水冷空調搭配艙內空氣循環，可使艙內溫度較外在工作環境降低約 4–5°C，改善長時間使用時的悶熱感。',
    image: '/images/products/human/soft/ac.jpg',
    alt: '獨立水冷空調',
  },
  {
    eyebrow: 'ERGONOMIC COMFORT',
    title: '90°–180° 人體工學躺椅',
    desc: '高質感牛皮訂製座椅支援多段角度調整，從坐姿到近乎平躺皆可自由選擇，提供更放鬆的使用姿勢。',
    image: '/images/products/human/soft/seat.jpg',
    alt: '人體工學牛皮訂製躺椅',
  },
  {
    eyebrow: 'TPU CHAMBER',
    title: '高強度 TPU 艙體',
    desc: '採用 1mm 高品質 TPU 柔性材料，兼具耐壓、柔韌與輕量特性，適合日常使用與商業場域長期配置。',
    image: '/images/products/human/soft/side.jpg',
    alt: '高強度 TPU 艙體',
  },
];

const VENUES = [
  '健身房／訓練中心',
  '運動恢復空間',
  '健康管理中心',
  '美容保養空間',
  '高端服務場域',
  '私人使用空間',
];

const SAFETY = [
  '壓力與電控雙重監測',
  '艙內緊急按鈕',
  '外部控制介面即時掌握設備狀態',
];

export default function MainContent() {
  return (
    <div className="space-y-20 md:space-y-28">

      {/* ===== Hero ===== */}
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">

        <div className="order-2 lg:order-1">
          <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-green-700">
            MILD PRESSURIZED OXYGEN EXPERIENCE
          </p>

          <h2 className="font-serif text-3xl font-semibold leading-tight text-green-900 md:text-5xl">
            把恢復與放鬆，
            <br />
            自然融入日常
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
            微壓富氧環境結合獨立水冷空調、人體工學躺椅、
            智慧控制與多重安全設計，打造更舒適、穩定，
            且容易融入日常與商業場域的氧艙體驗。
          </p>

          {/* 核心 Highlight */}
          <div className="mt-9 grid grid-cols-3 border-y border-gray-200">

            <div className="py-5 pr-3 text-center">
              <p className="text-xl font-semibold text-green-900 md:text-2xl">
                1.08–1.10
              </p>
              <p className="mt-1 text-xs text-gray-500">
                ATA 建議操作壓力
              </p>
            </div>

            <div className="border-x border-gray-200 px-3 py-5 text-center">
              <p className="text-xl font-semibold text-green-900 md:text-2xl">
                4–5°C
              </p>
              <p className="mt-1 text-xs text-gray-500">
                水冷降溫表現
              </p>
            </div>

            <div className="py-5 pl-3 text-center">
              <p className="text-xl font-semibold text-green-900 md:text-2xl">
                90°–180°
              </p>
              <p className="mt-1 text-xs text-gray-500">
                躺椅角度
              </p>
            </div>

          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative overflow-hidden rounded-[28px] border border-gray-200 bg-gray-100">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/products/human/soft/cover_with_machine.jpg"
                alt="躺椅式微高壓氧艙"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>

      </section>

      {/* ===== Experience ===== */}
      <section className="grid grid-cols-1 gap-8 rounded-[28px] bg-[#f7faf7] px-6 py-9 md:px-10 md:py-12 lg:grid-cols-12 lg:gap-12">

        <div className="lg:col-span-5">
          <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-green-700">
            DESIGNED FOR COMFORT
          </p>

          <h3 className="font-serif text-2xl font-semibold leading-tight text-green-900 md:text-4xl">
            舒適，
            <br className="hidden lg:block" />
            本來就應該是氧艙體驗的一部分
          </h3>
        </div>

        <div className="lg:col-span-7">
          <p className="text-base leading-8 text-gray-600">
            微壓氧艙的使用時間較長，因此真正影響體驗的，
            不只有壓力與供氧表現，也包括溫度、坐姿、空氣循環與操作過程。
            BDB 從這些細節重新設計整體使用環境，
            讓使用者可以更自在地完成每一次體驗。
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">

            <div className="border-t border-green-800 pt-4">
              <h4 className="font-serif text-lg font-semibold text-green-900">
                舒適坐躺
              </h4>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                多角度人體工學躺椅，依個人習慣自由調整。
              </p>
            </div>

            <div className="border-t border-green-800 pt-4">
              <h4 className="font-serif text-lg font-semibold text-green-900">
                獨立降溫
              </h4>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                水冷空調降低艙內悶熱感，提升長時間使用舒適度。
              </p>
            </div>

            <div className="border-t border-green-800 pt-4">
              <h4 className="font-serif text-lg font-semibold text-green-900">
                穩定環境
              </h4>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                空氣循環與系統控制共同維持穩定的艙內體驗。
              </p>
            </div>

          </div>
        </div>

      </section>

      {/* ===== Product Design ===== */}
      <section>
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-green-700">
            PRODUCT DESIGN
          </p>

          <h2 className="font-serif text-3xl font-semibold text-green-900 md:text-4xl">
            每一個細節，都為長時間使用而設計
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">

          {HIGHLIGHTS.map(({ eyebrow, title, desc, image, alt }) => (
            <article key={title}>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-gray-100">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div className="pt-5">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-green-700">
                  {eyebrow}
                </p>

                <h3 className="mt-2 font-serif text-2xl font-semibold text-green-900">
                  {title}
                </h3>

                <p className="mt-3 max-w-xl text-sm leading-7 text-gray-600 md:text-base">
                  {desc}
                </p>
              </div>

            </article>
          ))}

        </div>
      </section>

      {/* ===== Safety + Deployment ===== */}
      <section className="grid grid-cols-1 gap-10 border-y border-gray-200 py-10 md:py-14 lg:grid-cols-2 lg:gap-16">

        {/* Safety */}
        <div>
          <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-green-700">
            SAFETY
          </p>

          <h3 className="font-serif text-2xl font-semibold text-green-900 md:text-3xl">
            多重安全監控
          </h3>

          <p className="mt-4 max-w-xl leading-7 text-gray-600">
            從設備運行到艙內使用，
            透過多重監測與緊急應變設計，
            協助現場人員掌握設備狀態。
          </p>

          <div className="mt-7 space-y-4">
            {SAFETY.map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 border-b border-gray-100 pb-4"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-50 text-xs font-semibold text-green-800">
                  ✓
                </span>

                <span className="text-sm text-gray-700 md:text-base">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Deployment */}
        <div>
          <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-green-700">
            FLEXIBLE DEPLOYMENT
          </p>

          <h3 className="font-serif text-2xl font-semibold text-green-900 md:text-3xl">
            從單一空間，到商業場館
          </h3>

          <p className="mt-4 max-w-xl leading-7 text-gray-600">
            可依使用人數、空間與服務模式配置單人或雙人主機，
            從私人使用到專業商業場域皆可彈性規劃。
          </p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            {VENUES.map((venue) => (
              <span
                key={venue}
                className="rounded-full border border-green-100 bg-green-50/60 px-4 py-2 text-sm text-green-900"
              >
                {venue}
              </span>
            ))}
          </div>
        </div>

      </section>

    </div>
  );
}