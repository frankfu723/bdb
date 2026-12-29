
import Link from 'next/link';

import {
  ArrowRightIcon,
  CheckIcon,
  MinusIcon,
} from '@heroicons/react/24/outline';

import ProductCarousel from '@/components/ProductCarousel';

import Image from 'next/image';

import {
  PET_CHIP_CONTENT,
  PET_CHIP_IMAGES,
  PET_CHIP_PRODUCTS,
  PET_READER_MODELS,
  PET_CHIP_OVERVIEW,
  PET_CHIP_APPLICATIONS,
} from '@/data/regional/products/pet-chip';

// ==================================================
// CONTENT & STYLES
// ==================================================

const CONTENT = PET_CHIP_CONTENT;

const CONTAINER =
  'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12';

const SECTION_SPACING =
  'py-12 sm:py-16 lg:py-20';

const CARD =
  'min-w-0 overflow-hidden rounded-xl border border-[#E1E8E3] bg-white';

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
          mt-4 text-[15px] leading-[1.9]
          text-[#64736B] sm:text-[16px]
        ">
          {description}
        </p>
      )}

    </div>
  );
}

// ==================================================
// HERO
// ==================================================

function PetChipHero() {
  const navigation = [
    {
      title: PET_CHIP_PRODUCTS[0].name,
      href: '#standard-chip',
    },
    {
      title: PET_CHIP_PRODUCTS[1].name,
      href: '#temperature-chip',
    },
    {
      title: CONTENT.reader.title,
      href: '#reader',
    },
  ];

  return (
    <section className="
      border-b border-[#DCE5DF]
      bg-[#F1F5F2]
    ">

      <div className={`
        ${CONTAINER}
        py-12 sm:py-16 lg:py-20
      `}>

        <div className="
          grid items-center gap-8
          lg:grid-cols-[1.2fr_0.8fr]
          lg:gap-16
        ">

          {/* HERO CONTENT */}

          <div className="min-w-0">

            <p className="
              text-xs font-semibold uppercase
              tracking-[0.18em] text-[#557D6C]
            ">
              {CONTENT.hero.eyebrow}
            </p>

            <h1 className="
              mt-4 text-[34px] font-semibold
              leading-[1.3] tracking-tight
              text-[#0C3028]
              sm:text-[42px] lg:text-[50px]
            ">
              {CONTENT.hero.title}
            </h1>

            <p className="
              mt-4 text-lg font-medium
              text-[#557D6C] sm:text-xl
            ">
              {CONTENT.hero.subtitle}
            </p>

            <p className="
              mt-5 max-w-2xl
              text-[15px] leading-[1.9]
              text-[#64736B]
              sm:text-[17px]
            ">
              {CONTENT.hero.description}
            </p>

            {/* PRODUCT NAVIGATION */}

            <nav
              aria-label="產品快速導覽"
              className="
                mt-7 flex flex-wrap gap-3
              "
            >

              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="
                    group inline-flex items-center
                    gap-3 rounded-md
                    border border-[#D0DDD5]
                    bg-white px-4 py-2.5
                    text-xs font-medium
                    text-[#0C3028]
                    transition-colors
                    hover:border-[#557D6C]
                    sm:text-sm
                  "
                >

                  {item.title}

                  <ArrowRightIcon
                    aria-hidden="true"
                    className="
                      h-3.5 w-3.5
                      transition-transform
                      group-hover:translate-x-1
                      motion-reduce:transition-none
                    "
                  />

                </Link>
              ))}

            </nav>

          </div>

          {/* TECHNICAL OVERVIEW */}

          <div className="
            grid grid-cols-2 gap-3
            sm:gap-4
          ">

            {PET_CHIP_OVERVIEW.map((item) => (
              <div
                key={item.label}
                className="
                  rounded-lg
                  border border-[#DCE5DF]
                  bg-white p-5
                  lg:p-6
                "
              >

                <p className="
                  text-xs font-medium
                  text-[#64736B]
                  sm:text-sm
                ">
                  {item.label}
                </p>

                <p className="
                  mt-3 text-xl font-semibold
                  tracking-tight text-[#0C3028]
                  sm:text-2xl
                ">
                  {item.value}
                </p>

              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

// ==================================================
// MICROCHIP PRODUCTS
// ==================================================

function MicrochipProducts() {
  return (
    <section
      id="products"
      className={`
        scroll-mt-24 bg-white
        ${SECTION_SPACING}
      `}
    >

      <div className={CONTAINER}>

        <SectionHeading
          eyebrow="Microchip Collection"
          title="寵物晶片注射器"
          description={CONTENT.collection.description}
        />

        {/* PRODUCT GRID */}

        <div className="
          mt-8 grid grid-cols-1
          items-stretch gap-6
          lg:mt-10 lg:grid-cols-2
          xl:gap-8
        ">

          {PET_CHIP_PRODUCTS.map((product, index) => (

            <article
              key={product.number}
              id={
                index === 0
                  ? 'standard-chip'
                  : 'temperature-chip'
              }
              className={`
                ${CARD}
                flex scroll-mt-28 flex-col
              `}
            >

              {/* PRODUCT IMAGES */}

              <div className="min-w-0 bg-white">

                <ProductCarousel
                  images={product.images}
                  title={product.name}
                  variant="embedded"
                  className="
                    aspect-[4/3]
                    sm:aspect-[16/10]
                    lg:aspect-[4/3]
                  "
                  sizes="
                    (max-width: 1023px) 100vw,
                    (max-width: 1439px) 50vw,
                    650px
                  "
                />

              </div>

              {/* PRODUCT INFORMATION */}

              <div className="
                flex flex-1 flex-col
                border-t border-[#E8EDE9]
                p-6 sm:p-8
              ">

                <h3 className="
                  text-[25px] font-semibold
                  tracking-tight text-[#0C3028]
                  sm:text-[29px]
                ">
                  {product.name}
                </h3>

                <p className="
                  mt-2 text-sm
                  text-[#557D6C]
                ">
                  {product.en}
                </p>

                <p className="
                  mt-5 flex-1 text-[15px]
                  leading-[1.9] text-[#64736B]
                  sm:text-[16px]
                ">
                  {product.desc}
                </p>

                {/* SPECIFICATIONS */}

                <div className="mt-7">

                  <p className="
                    mb-3 text-xs font-semibold
                    tracking-wide text-[#557D6C]
                  ">
                    {CONTENT.collection.specifications}
                  </p>

                  <div className={`
                    grid grid-cols-1 gap-3
                    ${
                      product.specifications.length > 1
                        ? 'sm:grid-cols-2'
                        : ''
                    }
                  `}>

                    {product.specifications.map((spec) => (
                      <div
                        key={spec.size}
                        className="
                          rounded-lg
                          border border-[#E1E8E3]
                          bg-[#F1F5F2]
                          px-5 py-5
                        "
                      >

                        <p className="
                          text-xl font-semibold
                          tracking-tight
                          text-[#0C3028]
                          sm:text-2xl
                        ">
                          {spec.size}
                        </p>

                        <p className="
                          mt-2 text-sm
                          leading-relaxed
                          text-[#64736B]
                        ">
                          {spec.application}
                        </p>

                      </div>
                    ))}

                  </div>

                </div>

                {/* PRODUCT FEATURES */}

                <ul className="
                  mt-6 flex flex-wrap
                  gap-x-5 gap-y-3
                  border-t border-[#E8EDE9]
                  pt-5
                ">

                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="
                        flex items-center
                        gap-2 text-sm
                        text-[#64736B]
                      "
                    >

                      <CheckIcon
                        aria-hidden="true"
                        className="
                          h-4 w-4 shrink-0
                          text-[#557D6C]
                        "
                      />

                      {feature}

                    </li>
                  ))}

                </ul>

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}

// ==================================================
// READER FUNCTION STATUS
// ==================================================

function ReaderStatus({
  supported,
}: {
  supported: boolean;
}) {
  return (
    <span className={`
      inline-flex items-center
      justify-center gap-1.5
      text-xs font-medium
      sm:text-sm
      ${
        supported
          ? 'text-[#557D6C]'
          : 'text-[#87978E]'
      }
    `}>

      {supported ? (
        <CheckIcon
          aria-hidden="true"
          className="h-4 w-4 shrink-0"
        />
      ) : (
        <MinusIcon
          aria-hidden="true"
          className="h-4 w-4 shrink-0"
        />
      )}

      {supported ? '支援' : '不支援'}

    </span>
  );
}

// ==================================================
// READER COMPARISON
// ==================================================

function ReaderComparison() {
  return (
    <div className="min-w-0">

      <h3 className="
        text-[22px] font-semibold
        tracking-tight text-[#0C3028]
        sm:text-[25px]
      ">
        {CONTENT.comparison.title}
      </h3>

      <p className="
        mt-3 text-[15px]
        leading-[1.8] text-[#64736B]
      ">
        {CONTENT.comparison.description}
      </p>

      {/* COMPARISON TABLE */}

      <div className="
        mt-5 overflow-hidden
        rounded-lg border
        border-[#DCE5DF]
        bg-white
      ">

        <table className="
          w-full table-fixed
          border-collapse text-left
        ">

          <thead className="bg-[#F1F5F2]">

            <tr className="border-b border-[#DCE5DF]">

              <th
                scope="col"
                className="
                  w-[46%] px-3 py-4
                  text-xs font-semibold
                  text-[#0C3028]
                  sm:px-5 sm:text-sm
                "
              >
                {CONTENT.comparison.specificationLabel}
              </th>

              <th
                scope="col"
                className="
                  px-2 py-4 text-center
                  text-xs font-semibold
                  text-[#0C3028]
                  sm:text-sm
                "
              >
                {CONTENT.comparison.idLabel}
              </th>

              <th
                scope="col"
                className="
                  px-2 py-4 text-center
                  text-xs font-semibold
                  text-[#0C3028]
                  sm:text-sm
                "
              >
                {CONTENT.comparison.temperatureLabel}
              </th>

            </tr>

          </thead>

          <tbody>

            {PET_READER_MODELS.map((model) => (

              <tr
                key={model.name}
                className="
                  border-b border-[#E8EDE9]
                  last:border-b-0
                "
              >

                <th
                  scope="row"
                  className="
                    px-3 py-5
                    text-left font-normal
                    sm:px-5 sm:py-6
                  "
                >

                  <p className="
                    text-sm font-semibold
                    text-[#0C3028]
                    sm:text-base
                  ">
                    {model.name}
                  </p>

                  <p className="
                    mt-1 break-words
                    text-[11px] leading-relaxed
                    text-[#64736B]
                    sm:text-xs
                  ">
                    {model.en}
                  </p>

                  <p className="
                    mt-2 text-xs leading-relaxed
                    text-[#64736B]
                    sm:text-sm
                  ">
                    {model.desc}
                  </p>

                </th>

                <td className="px-2 py-5 text-center">

                  <ReaderStatus
                    supported={model.id}
                  />

                </td>

                <td className="px-2 py-5 text-center">

                  <ReaderStatus
                    supported={model.temperature}
                  />

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* READER FEATURES */}

      <ul className="
        mt-5 flex flex-wrap
        gap-x-5 gap-y-3
      ">

        {CONTENT.reader.features.slice(1).map((feature) => (
          <li
            key={feature}
            className="
              flex items-center
              gap-2 text-sm
              text-[#64736B]
            "
          >

            <CheckIcon
              aria-hidden="true"
              className="
                h-4 w-4 shrink-0
                text-[#557D6C]
              "
            />

            {feature}

          </li>
        ))}

      </ul>

      <p className="
        mt-5 text-xs
        leading-[1.8] text-[#64736B]
        sm:text-sm
      ">
        {CONTENT.comparison.note}
      </p>

    </div>
  );
}

// ==================================================
// RFID READER SECTION
// ==================================================

function RFIDReaderSection() {
  return (
    <section
      id="reader"
      className={`
        scroll-mt-24 bg-[#F1F5F2]
        ${SECTION_SPACING}
      `}
    >

      <div className={CONTAINER}>

        <SectionHeading
          eyebrow="Handheld RFID Reader"
          title={CONTENT.reader.title}
          description={CONTENT.reader.description}
        />

        <div className={`
          ${CARD}
          mt-8 grid grid-cols-1
          lg:mt-10
          lg:grid-cols-[0.95fr_1.05fr]
        `}>

          {/* READER IMAGES */}

          <div className="
            flex min-w-0 items-center
            bg-white
          ">

            <ProductCarousel
              images={PET_CHIP_IMAGES.reader}
              title={CONTENT.reader.carouselTitle}
              variant="embedded"
              className="
                aspect-[4/3]
                lg:aspect-square
              "
              sizes="
                (max-width: 1023px) 100vw,
                (max-width: 1439px) 48vw,
                650px
              "
            />

          </div>

          {/* READER COMPARISON */}

          <div className="
            flex flex-col justify-center
            border-t border-[#E1E8E3]
            p-5 sm:p-8
            lg:border-l lg:border-t-0
            xl:p-10
          ">

            <ReaderComparison />

          </div>

        </div>

      </div>

    </section>
  );
}

// ==================================================
// PACKAGING
// ==================================================

function PackagingCard() {
  return (
    <article className={`${CARD} flex flex-col`}>

      <div className="min-w-0">

        <div className="
            relative aspect-[16/10] 
            w-full overflow-hidden bg-white
        ">

        <Image
            src={PET_CHIP_IMAGES.packaging}
            alt={CONTENT.packaging.imageAlt}
            fill
            quality={90}
            sizes="
            (max-width: 1023px) 100vw,
            (max-width: 1439px) 45vw,
            580px
            "
            className="
            object-contain
            scale-[1.7]
            sm:scale-[1.8]
            "
        />

        </div>

      </div>

      <div className="
        flex flex-1 flex-col
        border-t border-[#E8EDE9]
        p-6 sm:p-8
      ">

        <p className="
          text-xs font-semibold uppercase
          tracking-[0.12em] text-[#557D6C]
        ">
          Standard Packaging
        </p>

        <h2 className="
          mt-3 text-2xl font-semibold
          tracking-tight text-[#0C3028]
          sm:text-[28px]
        ">
          {CONTENT.packaging.title}
        </h2>

        <p className="
          mt-4 text-[15px]
          leading-[1.85] text-[#64736B]
        ">
          {CONTENT.packaging.description}
        </p>

        <div className="
          mt-6 flex items-end gap-3
        ">

          <span className="
            text-[48px] font-semibold
            leading-none tracking-tight
            text-[#0C3028]
            sm:text-[56px]
          ">
            {CONTENT.packaging.quantity}
          </span>

          <span className="
            pb-1 text-lg font-medium
            text-[#557D6C]
          ">
            {CONTENT.packaging.unit}
          </span>

        </div>

        <p className="
          mt-4 text-sm leading-relaxed
          text-[#64736B]
        ">
          {CONTENT.packaging.note}
        </p>

      </div>

    </article>
  );
}

// ==================================================
// APPLICATIONS
// ==================================================

function ApplicationsPanel() {
  return (
    <div className="
      flex min-w-0 flex-col
      justify-center
    ">

      <SectionHeading
        eyebrow="Applications"
        title={CONTENT.applications.title}
        description={CONTENT.applications.description}
      />

      <div className="
        mt-6 grid grid-cols-1 gap-3
        sm:grid-cols-2 sm:gap-4
      ">

        {PET_CHIP_APPLICATIONS.map((item) => (
          <article
            key={item.number}
            className="
              min-w-0 rounded-lg
              border border-[#E1E8E3]
              bg-white p-5
              sm:p-6
            "
          >

            <h3 className="
              text-lg font-semibold
              tracking-tight
              text-[#0C3028]
              sm:text-xl
            ">
              {item.title}
            </h3>

            <p className="
              mt-2 text-xs
              text-[#557D6C]
            ">
              {item.en}
            </p>

            <p className="
              mt-4 text-[14px]
              leading-[1.8]
              text-[#64736B]
              sm:text-[15px]
            ">
              {item.desc}
            </p>

          </article>
        ))}

      </div>

    </div>
  );
}

// ==================================================
// PACKAGING & APPLICATIONS SECTION
// ==================================================

function PackagingAndApplications() {
  return (
    <section className={`
      bg-white ${SECTION_SPACING}
    `}>

      <div className={CONTAINER}>

        <div className="
          grid items-stretch gap-8
          lg:grid-cols-[0.85fr_1.15fr]
          lg:gap-12
        ">

          <PackagingCard />

          <ApplicationsPanel />

        </div>

      </div>

    </section>
  );
}

// ==================================================
// TAIWAN PET CHIP PAGE
// ==================================================

export default function TaiwanPetChipPage() {
  return (
    <main className="
      w-full bg-white font-sans
      text-[#33443D]
    ">

      <PetChipHero />

      <MicrochipProducts />

      <RFIDReaderSection />

      <PackagingAndApplications />

    </main>
  );
}
