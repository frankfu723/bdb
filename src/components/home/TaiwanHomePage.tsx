
import Image from 'next/image';
import Link from 'next/link';

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  Squares2X2Icon,
  BuildingOffice2Icon,
  WrenchScrewdriverIcon,
  PhotoIcon,
} from '@heroicons/react/24/outline';

import FeaturedVideos from '@/components/FeaturedVideos';
import ContactSection from '@/components/ContactSection';
import ProductCarousel from '@/components/ProductCarousel';

import {
  HOME_CONTENT,
  CHIP_PRODUCTS,
  OXY_PRODUCTS,
  TECHNICAL_SUMMARY,
  HOME_STRENGTHS,
} from '@/data/regional/home';

// ==================================================
// STYLES
// ==================================================

const CONTAINER =
  'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12';

const SECTION_SPACING =
  'py-12 sm:py-16 lg:py-20';

const PRODUCT_CARD = `
  min-w-0 overflow-hidden
  rounded-xl border border-[#E1E8E3]
  bg-white
  transition-colors duration-300
  hover:border-[#91B6A7]
`;

const STRENGTH_ICONS = {
  products: Squares2X2Icon,
  applications: BuildingOffice2Icon,
  support: WrenchScrewdriverIcon,
};

// ==================================================
// SECTION HEADING
// ==================================================

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-3xl">

      <p className="
        text-[11px] font-semibold uppercase
        tracking-[0.18em] text-[#557D6C]
        sm:text-xs
      ">
        {eyebrow}
      </p>

      <h2 className="
        mt-3 text-[28px] font-semibold
        leading-[1.35] tracking-tight
        text-[#0C3028]
        sm:text-[34px] lg:text-[40px]
      ">
        {title}
      </h2>

      {description && (
        <p className="
          mt-4 max-w-2xl text-[15px]
          leading-[1.9] text-[#64736B]
          sm:text-[16px]
        ">
          {description}
        </p>
      )}

    </div>
  );
}

// ==================================================
// TAIWAN HERO BANNER
// ==================================================

function TaiwanHeroBanner() {
  return (
    <section
      aria-labelledby="taiwan-hero-title"
      className="overflow-hidden bg-[#0C3028] text-white"
    >

      {/* ==========================================
          MAIN HERO
      ========================================== */}

      <div className="
        relative isolate grid grid-cols-1
        overflow-hidden
      ">

        {/* ==========================================
            HERO CONTENT
        ========================================== */}

        <div className={`
          ${CONTAINER}
          relative z-10
          py-12 sm:py-16
          lg:col-start-1 lg:row-start-1
          lg:flex lg:items-center
          lg:py-10
        `}>

          <div className="max-w-[640px] lg:max-w-[43%]">

            {/* BRAND NAME */}

            <p className="
              text-xs font-semibold
              uppercase tracking-[0.2em]
              text-[#C5D8D0]
              sm:text-sm
            ">
              {HOME_CONTENT.brand.name}
            </p>

            {/* HERO TITLE */}

            <h1
              id="taiwan-hero-title"
              className="
                mt-6 font-semibold
                leading-[1.25]
                tracking-[-0.035em]
                lg:mt-4 xl:mt-7
              "
            >

              <span className="
                block
                text-[clamp(32px,4.3vw,64px)]
                text-white
              ">
                {HOME_CONTENT.hero.titlePrimary}
              </span>

              <span className="
                mt-2 block
                text-[clamp(28px,3.4vw,48px)]
                text-[#C5D8D0]
                xl:mt-3
              ">
                {HOME_CONTENT.hero.titleSecondary}
              </span>

            </h1>

            {/* ENGLISH SUBTITLE */}

            <p className="
              mt-5 text-[11px]
              font-medium uppercase
              tracking-[0.16em]
              text-[#91B6A7]
              sm:text-xs
              lg:mt-4 xl:mt-6
            ">
              RFID Technology &amp; Oxygen Systems
            </p>

            {/* HERO DESCRIPTION */}

            <p className="
              mt-5 max-w-[540px]
              text-[15px] leading-[1.9]
              text-[#D0DFD8]
              sm:text-[17px]
              lg:mt-4 lg:text-[15px]
              xl:mt-6 xl:text-[17px]
            ">
              {HOME_CONTENT.hero.description}
            </p>

            {/* HERO ACTIONS */}

            <div className="
              mt-7 flex flex-wrap gap-3
              lg:mt-5 xl:mt-8
            ">

              <Link
                href="#chip-products"
                className="
                  group inline-flex items-center
                  justify-center gap-5
                  rounded-md bg-white
                  px-6 py-3.5
                  text-sm font-semibold
                  text-[#0C3028]
                  transition-colors duration-200
                  hover:bg-[#DCE8E1]
                "
              >
                {HOME_CONTENT.hero.exploreButton}

                <ArrowRightIcon
                  aria-hidden="true"
                  className="
                    h-4 w-4
                    transition-transform duration-200
                    group-hover:translate-x-1
                    motion-reduce:transition-none
                  "
                />
              </Link>

              <Link
                href="#contact"
                className="
                  group inline-flex items-center
                  justify-center gap-5
                  rounded-md border border-white/35
                  px-6 py-3.5
                  text-sm font-medium text-white
                  transition-colors duration-200
                  hover:border-white
                  hover:bg-white/10
                "
              >
                {HOME_CONTENT.hero.contactButton}

                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="
                    h-4 w-4
                    transition-transform duration-200
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                    motion-reduce:transition-none
                  "
                />
              </Link>

            </div>

          </div>

        </div>

        {/* ==========================================
            HERO BRAND PHOTOGRAPHY

            Original image: 1918 × 820
            Desktop: original ratio, no cropping
            Mobile: right-aligned animal composition
        ========================================== */}

        <div className="
          relative z-0
          w-full overflow-hidden
          aspect-[4/3]
          sm:aspect-[3/2]
          lg:col-start-1 lg:row-start-1
          lg:aspect-[1918/820] lg:self-stretch
        ">

          <Image
            src="/images/tw/bdb-hero-banner.png"
            alt="BDB 寶的寶品牌形象，兩隻貓咪與一隻柯基"
            fill
            priority
            quality={90}
            sizes="100vw"
            className="
              object-cover object-right
              lg:object-contain
              lg:object-center
            "
          />

          {/* MOBILE GRADIENT */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute inset-0
              bg-gradient-to-b
              from-[#0C3028]/15
              to-transparent
              lg:hidden
            "
          />

          {/* DESKTOP GRADIENT */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute inset-0
              hidden lg:block
              bg-gradient-to-r
              from-[#0C3028]/60
              via-transparent
              to-transparent
            "
          />

        </div>

      </div>

      {/* ==========================================
          CORE BUSINESS STRIP
      ========================================== */}

      <div className="
        border-t border-white/15
        bg-[#163F34]
      ">

        <div className={`
          ${CONTAINER}
          grid grid-cols-1
          divide-y divide-white/15
          sm:grid-cols-3
          sm:divide-x sm:divide-y-0
        `}>

          {HOME_CONTENT.hero.features.map((item) => (

            <div
              key={item.en}
              className="
                py-4
                sm:px-6 sm:py-5
                lg:px-8 lg:py-6
                sm:first:pl-0
              "
            >

              <p className="
                text-[10px] font-medium
                uppercase tracking-[0.14em]
                text-[#91B6A7]
                sm:text-[11px]
              ">
                {item.en}
              </p>

              <p className="
                mt-2 text-[15px]
                font-medium text-white
                sm:text-base
              ">
                {item.zh}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

// ==================================================
// RFID PRODUCT SECTION
// ==================================================

function ChipProductsSection() {
  return (
    <section
      id="chip-products"
      className={`
        bg-white
        ${SECTION_SPACING}
      `}
    >
      <div className={CONTAINER}>

        <div className="
          flex flex-col justify-between gap-5
          md:flex-row md:items-end
        ">

          <SectionHeading
            eyebrow={HOME_CONTENT.chipSection.eyebrow}
            title={HOME_CONTENT.chipSection.title}
            description={HOME_CONTENT.chipSection.description}
          />

          <Link
            href="/products/chip-series/pet"
            className="
              group inline-flex shrink-0
              items-center gap-3 self-start
              border-b border-[#0C3028] pb-2
              text-sm font-semibold
              text-[#0C3028]
              md:self-end
            "
          >
            {HOME_CONTENT.chipSection.viewAll}

            <ArrowRightIcon
              aria-hidden="true"
              className="
                h-4 w-4 transition-transform
                group-hover:translate-x-1
                motion-reduce:transition-none
              "
            />
          </Link>

        </div>

        {/* PRODUCT GRID */}

        <div className="
          mt-8 grid grid-cols-1
          items-stretch gap-5
          sm:grid-cols-2
          lg:mt-10 lg:grid-cols-3
          xl:gap-8
        ">

          {CHIP_PRODUCTS.map((product, index) => {
            const wideOnTablet =
              CHIP_PRODUCTS.length === 3 && index === 2;

            return (
              <article
                key={product.number}
                className={`
                  ${PRODUCT_CARD}
                  flex flex-col
                  ${
                    wideOnTablet
                      ? 'sm:col-span-2 sm:grid sm:grid-cols-2 lg:col-span-1 lg:flex'
                      : ''
                  }
                `}
              >

                {/* PRODUCT CAROUSEL */}

                <div className="min-w-0 bg-white">

                  {product.images.length > 0 ? (
                    <ProductCarousel
                      images={product.images}
                      title={product.title}
                      variant="embedded"
                      className="
                        aspect-[4/3]
                        sm:aspect-square
                      "
                      sizes="
                        (max-width: 639px) 100vw,
                        (max-width: 1023px) 50vw,
                        (max-width: 1439px) 33vw,
                        440px
                      "
                    />
                  ) : (
                    <div className="
                      flex aspect-square
                      items-center justify-center
                      bg-[#F1F5F2]
                    ">
                      <div className="
                        flex flex-col items-center
                        gap-3 text-[#557D6C]
                      ">
                        <PhotoIcon
                          aria-hidden="true"
                          className="h-10 w-10"
                        />

                        <p className="text-sm">
                          {HOME_CONTENT.chipSection.imageUnavailable}
                        </p>
                      </div>
                    </div>
                  )}

                </div>

                {/* PRODUCT INFORMATION */}

                <Link
                  href={product.href}
                  className="
                    group flex flex-1 flex-col
                    border-t border-[#E8EDE9]
                    p-5 sm:p-6
                  "
                >

                  <p className="
                    text-xs font-medium
                    text-[#557D6C]
                  ">
                    {product.label}
                  </p>

                  <h3 className="
                    mt-3 text-[22px] font-semibold
                    leading-snug tracking-tight
                    text-[#0C3028]
                    lg:text-[25px]
                  ">
                    {product.title}
                  </h3>

                  <p className="
                    mt-2 text-xs
                    leading-relaxed text-[#64736B]
                  ">
                    {product.en}
                  </p>

                  <p className="
                    mt-4 flex-1
                    text-[15px] leading-[1.85]
                    text-[#64736B]
                  ">
                    {product.desc}
                  </p>

                  <div className="
                    mt-5 flex items-center
                    justify-between gap-3
                    border-t border-[#E8EDE9] pt-4
                  ">

                    <span className="
                      text-sm font-semibold
                      text-[#0C3028]
                    ">
                      {HOME_CONTENT.chipSection.learnMore}
                    </span>

                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className="
                        h-5 w-5 shrink-0
                        text-[#557D6C]
                        transition-transform
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                        motion-reduce:transition-none
                      "
                    />

                  </div>

                </Link>

              </article>
            );
          })}

        </div>

        {/* ==========================================
            TECHNICAL SUMMARY
        ========================================== */}

        <div className="
          mt-6 overflow-hidden rounded-xl
          bg-[#F1F5F2] sm:mt-8
        ">

          <div className="
            grid grid-cols-1
            divide-y divide-[#DCE5DF]
            sm:grid-cols-3
            sm:divide-x sm:divide-y-0
          ">

            {TECHNICAL_SUMMARY.map((item) => {

              const values =
                item.label === '注射器標準包裝'
                  ? [item.value]
                  : item.value.split('／');

              return (
                <div
                  key={item.label}
                  className="
                    flex items-center
                    justify-between gap-4
                    px-5 py-5
                    sm:block sm:px-6
                    lg:px-8 lg:py-7
                  "
                >

                  <div className="min-w-0">

                    <p className="
                      text-[10px] font-medium
                      uppercase tracking-[0.1em]
                      text-[#557D6C]
                    ">
                      {item.en}
                    </p>

                    <p className="
                      mt-2 text-sm
                      text-[#64736B]
                    ">
                      {item.label}
                    </p>

                  </div>

                  <div className="
                    shrink-0 text-right
                    sm:mt-3 sm:text-left
                  ">

                    {values.map((value, index) => (
                      <p
                        key={`${value}-${index}`}
                        className="
                          text-[18px] font-semibold
                          leading-[1.45]
                          tracking-tight
                          text-[#0C3028]
                          sm:text-xl lg:text-2xl
                        "
                      >
                        {value}
                      </p>
                    ))}

                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}

// ==================================================
// OXYGEN PRODUCT SECTION
// ==================================================

function OxygenProductsSection() {
  const hasThreeProducts = OXY_PRODUCTS.length === 3;

  return (
    <section
      id="oxy-products"
      className={`
        bg-[#F1F5F2]
        ${SECTION_SPACING}
      `}
    >
      <div className={CONTAINER}>

        <SectionHeading
          eyebrow={HOME_CONTENT.oxySection.eyebrow}
          title={HOME_CONTENT.oxySection.title}
          description={HOME_CONTENT.oxySection.description}
        />

        {/* OXYGEN PRODUCT GRID */}

        <div className={`
          mt-8 grid grid-cols-1 gap-5
          sm:grid-cols-2 lg:mt-10 xl:gap-8
          ${
            hasThreeProducts
              ? 'lg:grid-cols-3'
              : 'lg:grid-cols-2'
          }
        `}>

          {OXY_PRODUCTS.map((product, index) => (

            <Link
              key={product.title}
              href={product.href}
              className={`
                ${PRODUCT_CARD}
                group flex flex-col
                ${
                  hasThreeProducts && index === 2
                    ? 'sm:col-span-2 sm:grid sm:grid-cols-2 lg:col-span-1 lg:flex'
                    : ''
                }
              `}
            >

              {/* EQUIPMENT IMAGE */}

              <div className={`
                relative min-w-0
                overflow-hidden bg-white
                ${
                  hasThreeProducts
                    ? 'aspect-[4/3] sm:aspect-square'
                    : 'aspect-[4/3]'
                }
              `}>

                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  quality={90}
                  sizes={
                    hasThreeProducts
                      ? '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1439px) 33vw, 440px'
                      : '(max-width: 639px) 100vw, (max-width: 1439px) 50vw, 650px'
                  }
                  className="
                    object-contain p-2 sm:p-4
                    transition-transform duration-500
                    group-hover:scale-[1.025]
                    motion-reduce:transform-none
                    motion-reduce:transition-none
                  "
                />

              </div>

              {/* PRODUCT INFORMATION */}

              <div className="
                flex flex-1 flex-col
                border-t border-[#E8EDE9]
                p-5 sm:p-6
              ">

                <p className="
                  text-xs font-medium
                  text-[#557D6C]
                ">
                  {product.category}
                </p>

                <h3 className="
                  mt-3 text-[24px] font-semibold
                  leading-snug tracking-tight
                  text-[#0C3028] lg:text-[27px]
                ">
                  {product.title}
                </h3>

                <p className="
                  mt-2 text-xs leading-relaxed
                  text-[#64736B]
                ">
                  {product.en}
                </p>

                <p className="
                  mt-4 flex-1 text-[15px]
                  leading-[1.85] text-[#64736B]
                ">
                  {product.desc}
                </p>

                <div className="
                  mt-5 flex items-center
                  justify-between gap-3
                  border-t border-[#E8EDE9] pt-4
                ">

                  <span className="
                    text-sm font-semibold
                    text-[#0C3028]
                  ">
                    {HOME_CONTENT.oxySection.learnMore}
                  </span>

                  <ArrowUpRightIcon
                    aria-hidden="true"
                    className="
                      h-5 w-5 shrink-0
                      text-[#557D6C]
                      transition-transform
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5
                      motion-reduce:transition-none
                    "
                  />

                </div>

              </div>

            </Link>

          ))}

        </div>

      </div>
    </section>
  );
}

// ==================================================
// COMPANY STRENGTHS
// ==================================================

function CompanyStrengthsSection() {
  return (
    <section className={`
      bg-white ${SECTION_SPACING}
    `}>
      <div className={CONTAINER}>

        <div className="
          flex flex-col justify-between gap-5
          md:flex-row md:items-end
        ">

          <SectionHeading
            eyebrow={HOME_CONTENT.aboutSection.eyebrow}
            title={HOME_CONTENT.aboutSection.title}
            description={HOME_CONTENT.aboutSection.description}
          />

          <Link
            href="/about"
            className="
              inline-flex shrink-0
              items-center gap-3 self-start
              border-b border-[#0C3028]
              pb-2 text-sm font-semibold
              text-[#0C3028] md:self-end
            "
          >
            {HOME_CONTENT.aboutSection.learnMore}

            <ArrowRightIcon
              aria-hidden="true"
              className="h-4 w-4"
            />
          </Link>

        </div>

        {/* STRENGTHS GRID */}

        <div className="
          mt-8 grid grid-cols-1
          gap-5 md:grid-cols-3
          lg:mt-10 xl:gap-8
        ">

          {HOME_STRENGTHS.map((item) => {
            const Icon = STRENGTH_ICONS[item.icon];

            return (
              <article
                key={item.number}
                className="
                  rounded-xl
                  border border-[#E1E8E3]
                  p-6 lg:p-8
                "
              >

                <div className="
                  flex h-12 w-12
                  items-center justify-center
                  rounded-lg bg-[#F1F5F2]
                ">
                  <Icon
                    aria-hidden="true"
                    className="h-6 w-6 text-[#557D6C]"
                  />
                </div>

                <h3 className="
                  mt-5 text-xl font-semibold
                  tracking-tight text-[#0C3028]
                ">
                  {item.title}
                </h3>

                <p className="
                  mt-2 text-xs font-medium
                  text-[#557D6C]
                ">
                  {item.en}
                </p>

                <p className="
                  mt-4 text-[15px]
                  leading-[1.85] text-[#64736B]
                ">
                  {item.desc}
                </p>

              </article>
            );
          })}

        </div>

      </div>

    </section>
  );
}

// ==================================================
// TAIWAN HOMEPAGE
// ==================================================

export default function TaiwanHomePage() {
  return (
    <main className="
      w-full bg-white font-sans
      text-[#33443D]
    ">

      <TaiwanHeroBanner />

      <ChipProductsSection />

      <OxygenProductsSection />

      <CompanyStrengthsSection />

      {HOME_CONTENT.showFeaturedVideos && (
        <FeaturedVideos />
      )}

      <section
        id="contact"
        className="bg-white"
      >
        <ContactSection />
      </section>

    </main>
  );
}
