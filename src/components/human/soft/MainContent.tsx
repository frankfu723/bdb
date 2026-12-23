'use client';

import Image from 'next/image';

import {
  HUMAN_SOFT_CONTENT,
  HUMAN_SOFT_HIGHLIGHTS,
} from '@/data/regional/products/human-soft';

export default function MainContent() {
  const {
    hero,
    experience,
    design,
    safety,
    deployment,
  } = HUMAN_SOFT_CONTENT;

  return (
    <div className="space-y-20 md:space-y-28">

      {/* ==========================================
          HERO
      ========================================== */}

      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">

        <div className="order-2 lg:order-1">

          <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-green-700">
            {hero.eyebrow}
          </p>

          <h2 className="font-sans text-3xl font-semibold leading-tight text-green-900 md:text-5xl">
            {hero.titlePrimary}
            <br />
            {hero.titleSecondary}
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
            {hero.description}
          </p>

          {/* 核心 Highlight */}

          <div className="mt-9 grid grid-cols-3 border-y border-gray-200">

            {hero.metrics.map((metric, index) => (
              <div
                key={metric.label}
                className={
                  index === 0
                    ? 'py-5 pr-3 text-center'
                    : index === 1
                      ? 'border-x border-gray-200 px-3 py-5 text-center'
                      : 'py-5 pl-3 text-center'
                }
              >
                <p className="text-xl font-semibold text-green-900 md:text-2xl">
                  {metric.value}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {metric.label}
                </p>
              </div>
            ))}

          </div>

        </div>

        <div className="order-1 lg:order-2">

          <div className="relative overflow-hidden rounded-[28px] border border-gray-200 bg-gray-100">

            <div className="relative aspect-[4/3] w-full">

              <Image
                src={hero.image}
                alt={hero.alt}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

            </div>

          </div>

        </div>

      </section>

      {/* ==========================================
          EXPERIENCE
      ========================================== */}

      <section className="grid grid-cols-1 gap-8 rounded-[28px] bg-[#f7faf7] px-6 py-9 md:px-10 md:py-12 lg:grid-cols-12 lg:gap-12">

        <div className="lg:col-span-5">

          <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-green-700">
            {experience.eyebrow}
          </p>

          <h3 className="font-sans text-2xl font-semibold leading-tight text-green-900 md:text-4xl">
            {experience.titlePrimary}
            <br className="hidden lg:block" />
            {experience.titleSecondary}
          </h3>

        </div>

        <div className="lg:col-span-7">

          <p className="text-base leading-8 text-gray-600">
            {experience.description}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">

            {experience.features.map((feature) => (
              <div
                key={feature.title}
                className="border-t border-green-800 pt-4"
              >

                <h4 className="font-sans text-lg font-semibold text-green-900">
                  {feature.title}
                </h4>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {feature.desc}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ==========================================
          PRODUCT DESIGN
      ========================================== */}

      <section>

        <div className="mx-auto mb-12 max-w-3xl text-center">

          <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-green-700">
            {design.eyebrow}
          </p>

          <h2 className="font-sans text-3xl font-semibold text-green-900 md:text-4xl">
            {design.title}
          </h2>

        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">

          {HUMAN_SOFT_HIGHLIGHTS.map(
            ({ eyebrow, title, desc, image, alt }) => (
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

                  <h3 className="mt-2 font-sans text-2xl font-semibold text-green-900">
                    {title}
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-7 text-gray-600 md:text-base">
                    {desc}
                  </p>

                </div>

              </article>
            )
          )}

        </div>

      </section>

      {/* ==========================================
          SAFETY + DEPLOYMENT
      ========================================== */}

      <section className="grid grid-cols-1 gap-10 border-y border-gray-200 py-10 md:py-14 lg:grid-cols-2 lg:gap-16">

        {/* Safety */}

        <div>

          <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-green-700">
            {safety.eyebrow}
          </p>

          <h3 className="font-sans text-2xl font-semibold text-green-900 md:text-3xl">
            {safety.title}
          </h3>

          <p className="mt-4 max-w-xl leading-7 text-gray-600">
            {safety.description}
          </p>

          <div className="mt-7 space-y-4">

            {safety.items.map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 border-b border-gray-100 pb-4"
              >

                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-50 text-xs font-semibold text-green-800"
                >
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
            {deployment.eyebrow}
          </p>

          <h3 className="font-sans text-2xl font-semibold text-green-900 md:text-3xl">
            {deployment.title}
          </h3>

          <p className="mt-4 max-w-xl leading-7 text-gray-600">
            {deployment.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-2.5">

            {deployment.venues.map((venue) => (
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