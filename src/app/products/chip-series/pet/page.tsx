import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

import { IS_CHINA } from '@/config/site';
import { CN_PET_GLASS } from '@/data/regional/products/cn-rfid';
import { CN_RFID_ACCESSORIES_HREF } from '@/data/regional/products/cn-rfid-catalog';

import ContactSection from '@/components/ContactSection';
import ProductCarousel from '@/components/ProductCarousel';

import ProductImage from './ProductImage';
import GlassTubeVisual from './GlassTubeVisual';
import TaiwanPetChipPage from './TaiwanPetChipPage';

import {
  PET_CHIP_CONTENT,
  PET_CHIP_IMAGES,
  PET_CHIP_PRODUCTS,
  PET_READER_MODELS,
  PET_CHIP_OVERVIEW,
  PET_CHIP_APPLICATIONS,
  PET_GLASS_TUBE,
} from '@/data/regional/products/pet-chip';

export const metadata = PET_CHIP_CONTENT.metadata;

const CONTENT = PET_CHIP_CONTENT;

// ==================================================
// SHARED COMPONENT
// ==================================================

function SectionHeading({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="max-w-4xl">
      <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-gray-500">
        {eyebrow}
      </p>

      <h2 className="mt-4 font-sans text-2xl font-semibold tracking-wide text-green-900 sm:text-3xl">
        {title}
      </h2>

      {desc && (
        <p className="mt-5 text-pretty text-base leading-8 text-gray-600 sm:text-lg">
          {desc}
        </p>
      )}
    </div>
  );
}

// ==================================================
// PAGE
// ==================================================

export default function PetChipPage() {
  if (!IS_CHINA) {
    return <TaiwanPetChipPage />;
  }

  return (
    <main className="w-full overflow-hidden bg-white font-sans">

      {/* HERO */}

      <section className="mx-auto max-w-7xl px-6 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:px-12">

        <div className="mx-auto max-w-4xl text-center">

          <p className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-gray-500 sm:text-sm">
            {CONTENT.hero.eyebrow}
          </p>

          <h1 className="mt-5 font-sans text-4xl font-semibold tracking-wide text-green-900 sm:text-5xl">
            {CONTENT.hero.title}
          </h1>

          <p className="mt-5 font-sans text-lg font-medium tracking-wide text-gray-700 sm:text-xl">
            {CONTENT.hero.subtitle}
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
            {CONTENT.hero.description}
          </p>

        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 border-y border-gray-100 py-5 text-sm font-medium text-gray-600 sm:text-base">

          <span>{CONTENT.hero.identification}</span>

          <span className="hidden text-gray-300 sm:inline">
            /
          </span>

          <span>{CONTENT.hero.temperature}</span>

          <span className="hidden text-gray-300 sm:inline">
            /
          </span>

          <span>{CONTENT.hero.reader}</span>

          {PET_GLASS_TUBE && (
            <>
              <span className="hidden text-gray-300 sm:inline">
                /
              </span>

              <Link
                href="#glass-tube"
                className="transition-colors hover:text-green-900"
              >
                {PET_GLASS_TUBE.name}
              </Link>
            </>
          )}

        </div>
      </section>

      {/* PRODUCT SHOWCASE */}

      <section
        id="products"
        className="mx-auto max-w-7xl px-6 pb-20 sm:px-8 lg:px-12"
      >

        <div className="mb-10 sm:mb-14">
          <SectionHeading
            eyebrow="PRODUCT COLLECTION"
            title={CONTENT.collection.title}
            desc={CONTENT.collection.description}
          />
        </div>

        <div className="space-y-16 sm:space-y-24 lg:space-y-32">

          {/* STANDARD & TEMPERATURE CHIPS */}

          {PET_CHIP_PRODUCTS.map((product, index) => (
            <article
              key={product.number}
              className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >

              <div
                className={`lg:col-span-7 ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <ProductCarousel
                  images={product.images}
                  title={product.name}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="aspect-[5/4] sm:aspect-[6/4] lg:aspect-[5/4]"
                  priority={index === 0}
                />
              </div>

              <div
                className={`lg:col-span-5 ${
                  index % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div className="max-w-lg">

                  <span className="font-sans text-sm font-medium tracking-[0.15em] text-gray-500">
                    {product.number} / RFID SERIES
                  </span>

                  <h3 className="mt-5 font-sans text-2xl font-semibold tracking-wide text-green-900 sm:text-3xl">
                    {product.name}
                  </h3>

                  <p className="mt-3 font-sans text-sm text-gray-500 sm:text-base">
                    {product.en}
                  </p>

                  <div className="my-7 h-px w-14 bg-green-800/40" />

                  <p className="text-base leading-8 text-gray-700 sm:text-lg">
                    {product.desc}
                  </p>

                  {product.specifications && (
                    <div className="mt-8">

                      <p className="mb-4 text-sm font-medium tracking-wide text-gray-500">
                        {CONTENT.collection.specifications}
                      </p>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {product.specifications.map((spec) => (
                          <div
                            key={spec.size}
                            className="rounded-xl border border-green-900/10 bg-[#F7F9F7] px-4 py-5"
                          >
                            <p className="text-lg font-semibold text-green-900 sm:text-xl">
                              {spec.size}
                            </p>

                            <p className="mt-2 text-sm leading-6 text-gray-600">
                              {spec.application}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-8 space-y-4">
                    {product.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 text-base text-gray-700"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-green-800" />

                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            </article>
          ))}

          {/* RFID READER */}

          <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">

            <div className="lg:col-span-7">
              <ProductCarousel
                images={PET_CHIP_IMAGES.reader}
                title={CONTENT.reader.carouselTitle}
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="aspect-[5/4] sm:aspect-[6/4] lg:aspect-[5/4]"
              />
            </div>

            <div className="lg:col-span-5">
              <div className="max-w-lg">

                <span className="font-sans text-sm font-medium tracking-[0.15em] text-gray-500">
                  03 / RFID READER
                </span>

                <h3 className="mt-5 font-sans text-2xl font-semibold tracking-wide text-green-900 sm:text-3xl">
                  {CONTENT.reader.title}
                </h3>

                <p className="mt-3 font-sans text-sm text-gray-500 sm:text-base">
                  Handheld RFID Reader
                </p>

                <div className="my-7 h-px w-14 bg-green-800/40" />

                <p className="text-base leading-8 text-gray-700 sm:text-lg">
                  {CONTENT.reader.description}
                </p>

                <div className="mt-8 space-y-4">
                  {CONTENT.reader.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 text-base text-gray-700"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-green-800" />

                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </article>

          {/* GLASS TRANSPONDER — CHINA ONLY */}

          {PET_GLASS_TUBE && (
            <article
              id="glass-tube"
              className="
                grid scroll-mt-28 items-center gap-8
                lg:grid-cols-12 lg:gap-12
              "
            >

              <div className="lg:order-2 lg:col-span-7">
                <GlassTubeVisual
                  images={PET_GLASS_TUBE.images}
                  title={PET_GLASS_TUBE.name}
                  labels={CN_PET_GLASS.photos.map((photo) => photo.alt)}
                  className="aspect-[5/4] sm:aspect-[6/4] lg:aspect-[5/4]"
                />
              </div>

              <div className="lg:order-1 lg:col-span-5">
                <div className="max-w-lg">

                  <span className="font-sans text-sm font-medium tracking-[0.15em] text-gray-500">
                    {PET_GLASS_TUBE.number} / GLASS TRANSPONDER
                  </span>

                  <h3 className="mt-5 font-sans text-2xl font-semibold tracking-wide text-green-900 sm:text-3xl">
                    {PET_GLASS_TUBE.name}
                  </h3>

                  <p className="mt-3 font-sans text-sm text-gray-500 sm:text-base">
                    {PET_GLASS_TUBE.en}
                  </p>

                  <div className="my-7 h-px w-14 bg-green-800/40" />

                  <p className="text-base leading-8 text-gray-700 sm:text-lg">
                    {PET_GLASS_TUBE.description}
                  </p>

                  <Link
                    href={PET_GLASS_TUBE.href}
                    className="
                      group mt-8 inline-flex items-center
                      justify-center gap-6
                      rounded-sm bg-green-900
                      px-6 py-3.5
                      text-sm font-semibold text-white
                      transition-colors hover:bg-green-800
                    "
                  >
                    查看产品详情

                    <ArrowRightIcon
                      aria-hidden="true"
                      className="
                        h-4 w-4
                        transition-transform
                        group-hover:translate-x-1
                        motion-reduce:transition-none
                      "
                    />
                  </Link>

                </div>
              </div>
            </article>
          )}

        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-12 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-5 rounded-xl border border-[#DCE5DF] bg-[#F7F9F7] p-5 sm:flex-row sm:items-center sm:p-7">
          <div>
            <h2 className="text-lg font-semibold text-green-900 sm:text-xl">RFID 标签与配套组件</h2>
            <p className="mt-2 text-sm leading-7 text-gray-600">浏览 ST800 手持机、电子标签、注射枪及配套器材。</p>
          </div>
          <Link href={CN_RFID_ACCESSORIES_HREF} className="inline-flex shrink-0 items-center gap-3 rounded-sm bg-green-900 px-5 py-3 text-sm font-semibold text-white hover:bg-green-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
            查看配套产品 <ArrowRightIcon aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* READER COMPARISON */}

      <section className="bg-[#F7F9F7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

          <SectionHeading
            eyebrow="READER CONFIGURATIONS"
            title={CONTENT.comparison.title}
            desc={CONTENT.comparison.description}
          />

          <div className="mt-10 overflow-hidden rounded-2xl border border-gray-200 bg-white">
            <div className="overflow-x-auto">

              <table className="w-full min-w-[640px] border-collapse text-left">

                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">

                    <th className="w-[48%] px-6 py-6 font-sans text-base font-semibold text-green-900 sm:px-8">
                      {CONTENT.comparison.specificationLabel}
                    </th>

                    <th className="px-5 py-6 text-center font-sans text-base font-semibold text-green-900">
                      {CONTENT.comparison.idLabel}
                    </th>

                    <th className="px-5 py-6 text-center font-sans text-base font-semibold text-green-900">
                      {CONTENT.comparison.temperatureLabel}
                    </th>

                  </tr>
                </thead>

                <tbody>
                  {PET_READER_MODELS.map((model) => (
                    <tr
                      key={model.name}
                      className="border-b border-gray-100 last:border-b-0"
                    >

                      <td className="px-6 py-6 sm:px-8">
                        <p className="font-sans text-lg font-semibold text-green-900">
                          {model.name}
                        </p>

                        <p className="mt-1 text-sm text-gray-500">
                          {model.en}
                        </p>

                        <p className="mt-2 text-base leading-7 text-gray-600">
                          {model.desc}
                        </p>
                      </td>

                      <td className="px-5 py-6 text-center">
                        <span
                          className={`text-xl font-semibold ${
                            model.id
                              ? 'text-green-800'
                              : 'text-gray-300'
                          }`}
                        >
                          {model.id ? '✓' : '—'}
                        </span>
                      </td>

                      <td className="px-5 py-6 text-center">
                        <span
                          className={`text-xl font-semibold ${
                            model.temperature
                              ? 'text-green-800'
                              : 'text-gray-300'
                          }`}
                        >
                          {model.temperature ? '✓' : '—'}
                        </span>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>

            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-gray-500">
            {CONTENT.comparison.note}
          </p>

        </div>
      </section>

      {/* PACKAGING */}

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-24 lg:px-12">

        <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-14">

          <div className="lg:col-span-7">
            <div className="
              relative aspect-[16/10]
              w-full overflow-hidden
              rounded-[24px] bg-white
            ">
              <Image
                src={PET_CHIP_IMAGES.packaging}
                alt={CONTENT.packaging.imageAlt}
                fill
                quality={90}
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="
                  object-contain
                  scale-[1.7]
                  sm:scale-[1.8]
                "
              />
            </div>
          </div>

          <div className="lg:col-span-5">

            <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-gray-500">
              STANDARD PACKAGING
            </p>

            <h2 className="mt-5 font-sans text-2xl font-semibold tracking-wide text-green-900 sm:text-3xl">
              {CONTENT.packaging.title}
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-700 sm:text-lg">
              {CONTENT.packaging.description}
            </p>

            <div className="mt-9 flex items-end gap-3">

              <span className="font-sans text-5xl font-semibold leading-none text-green-900 sm:text-6xl">
                {CONTENT.packaging.quantity}
              </span>

              <span className="pb-1 font-sans text-lg font-medium text-green-900">
                {CONTENT.packaging.unit}
              </span>

            </div>

            <div className="mt-8 h-px w-full bg-gray-100" />

            <p className="mt-5 text-sm leading-7 text-gray-500">
              {CONTENT.packaging.note}
            </p>

          </div>
        </div>
      </section>

      {/* TECHNICAL OVERVIEW */}

      <section className="border-y border-gray-100 py-14 sm:py-16">

        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

          <p className="mb-8 font-sans text-xs font-medium uppercase tracking-[0.18em] text-gray-500">
            PRODUCT OVERVIEW
          </p>

          <div className="grid grid-cols-2 gap-x-7 gap-y-9 lg:grid-cols-4 lg:gap-10">

            {PET_CHIP_OVERVIEW.map((item) => (
              <div key={item.label}>
                <p className="font-sans text-base text-gray-600">
                  {item.label}
                </p>

                <p className="mt-3 font-sans text-xl font-semibold text-green-900 sm:text-2xl">
                  {item.value}
                </p>
              </div>
            ))}

          </div>

          <p className="mt-8 text-sm leading-7 text-gray-500">
            {CONTENT.overview.note}
          </p>

        </div>
      </section>

      {/* APPLICATIONS */}

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-24 lg:px-12">

        <SectionHeading
          eyebrow="APPLICATIONS"
          title={CONTENT.applications.title}
          desc={CONTENT.applications.description}
        />

        <div className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">

          {PET_CHIP_APPLICATIONS.map((item) => (
            <div
              key={item.number}
              className="min-w-0 border-t border-gray-200 pt-6"
            >
              <span className="font-sans text-sm font-medium text-gray-500">
                {item.number}
              </span>

              <h3 className="mt-5 font-sans text-xl font-semibold tracking-wide text-green-900">
                {item.title}
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {item.en}
              </p>

              <p className="mt-5 text-balance text-base leading-8 text-gray-600">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* CONTACT */}

      <ContactSection />

    </main>
  );
}