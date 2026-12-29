import Image from 'next/image';
import Link from 'next/link';

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  DocumentCheckIcon,
  ChatBubbleBottomCenterTextIcon,
  ClockIcon,
  ShieldCheckIcon,
  HandThumbUpIcon,
  LightBulbIcon,
} from '@heroicons/react/24/outline';

import Certificates from '@/components/Certificates';

import {
  ABOUT_CONTENT,
  ABOUT_IMAGES,
  ABOUT_BUSINESS_FOCUS,
  ABOUT_ADVANTAGES,
  ABOUT_CERTIFICATES,
} from '@/data/regional/about';

const CONTAINER =
  'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12';

const ICONS = {
  quality: DocumentCheckIcon,
  consultation: ChatBubbleBottomCenterTextIcon,
  support: ClockIcon,
  compliance: ShieldCheckIcon,
  service: HandThumbUpIcon,
  innovation: LightBulbIcon,
};

export default function TaiwanAboutPage() {
  const {
    hero,
    brand,
    breadcrumb,
    business,
    quality,
    contact,
  } = ABOUT_CONTENT;

  return (
    <div className="w-full bg-white font-sans text-[#33443D]">

      {/* COMPANY INTRODUCTION */}

      <section className="border-b border-[#E1E8E3] bg-[#F3F6F3]">

        <div className={`${CONTAINER} py-8 sm:py-12 lg:py-16`}>

          <nav
            aria-label={breadcrumb.ariaLabel}
            className="mb-8 flex items-center gap-3 text-xs text-[#64736B]"
          >
            <Link href="/" className="hover:text-[#0C3028]">
              {breadcrumb.home}
            </Link>

            <span aria-hidden="true">/</span>

            <span aria-current="page" className="text-[#0C3028]">
              {breadcrumb.current}
            </span>
          </nav>

          <div className="
            grid grid-cols-1 items-center gap-10
            lg:grid-cols-[0.9fr_1.1fr]
            lg:gap-14 xl:gap-20
          ">

            <div className="min-w-0">

              <p className="
                text-xs font-medium uppercase
                tracking-[0.2em] text-[#557D6C]
              ">
                {brand.name}
              </p>

              <h1 className="
                mt-5 text-4xl font-semibold
                leading-tight tracking-tight
                text-[#0C3028]
                sm:text-5xl xl:text-6xl
              ">
                {hero.title}
              </h1>

              <p className="
                mt-5 text-xl font-medium
                leading-relaxed tracking-tight
                text-[#557D6C] sm:text-2xl
              ">
                {hero.subtitlePrimary}
                <span className="block">
                  {hero.subtitleSecondary}
                </span>
              </p>

              <div className="
                mt-6 space-y-4 text-base
                leading-8 text-[#64736B]
              ">
                {hero.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">

                <Link
                  href="#business-focus"
                  className="
                    inline-flex items-center gap-4
                    rounded-md bg-[#0C3028]
                    px-5 py-3 text-sm font-medium text-white
                    transition-colors hover:bg-[#21483C]
                  "
                >
                  認識核心業務
                  <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                </Link>

                {contact?.href && (
                  <Link
                    href={contact.href}
                    target={contact.external ? '_blank' : undefined}
                    rel={contact.external ? 'noopener noreferrer' : undefined}
                    className="
                      inline-flex items-center gap-3
                      rounded-md border border-[#A5BBAE]
                      px-5 py-3 text-sm font-medium text-[#0C3028]
                      transition-colors hover:bg-white
                    "
                  >
                    {hero.contactButton}
                    <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}

              </div>

            </div>

            {/* BRAND IMAGE */}

            <figure className="min-w-0">

              <div className="
                relative aspect-[4/3] w-full
                overflow-hidden rounded-xl bg-white
              ">
                <Image
                  src={ABOUT_IMAGES.hero}
                  alt={hero.imageAlt}
                  fill
                  priority
                  quality={90}
                  sizes="(max-width: 1023px) 100vw, 55vw"
                  className="object-contain"
                />
              </div>

              <figcaption className="
                mt-3 flex flex-wrap items-center justify-between
                gap-3 text-xs tracking-wide text-[#64736B]
              ">
                <span>{brand.name}</span>
                <span>{brand.established}</span>
              </figcaption>

            </figure>

          </div>

        </div>

      </section>

      {/* CORE BUSINESS */}

      <section
        id="business-focus"
        className={`${CONTAINER} scroll-mt-36 py-12 sm:py-16`}
      >

        <div className="max-w-3xl">

          <h2 className="
            text-3xl font-semibold
            tracking-tight text-[#0C3028] md:text-4xl
          ">
            {business.title}
          </h2>

          <p className="mt-4 text-base leading-7 text-[#64736B]">
            {business.description}
          </p>

        </div>

        <div className="
          mt-8 grid grid-cols-1
          divide-y divide-[#DCE5DF]
          border-y border-[#DCE5DF]
          md:grid-cols-3 md:divide-x md:divide-y-0
        ">

          {ABOUT_BUSINESS_FOCUS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="
                group flex min-w-0 flex-col
                px-4 py-7 sm:px-6
                transition-colors hover:bg-[#F5F8F6]
              "
            >

              <div className="flex items-start justify-between gap-3">

                <h3 className="text-xl font-semibold text-[#0C3028]">
                  {item.title}
                </h3>

                <ArrowUpRightIcon
                  className="h-5 w-5 shrink-0 text-[#557D6C]"
                  aria-hidden="true"
                />

              </div>

              <p className="mt-2 text-xs tracking-wide text-[#557D6C]">
                {item.en}
              </p>

              <p className="mt-4 flex-1 text-sm leading-7 text-[#64736B]">
                {item.desc}
              </p>

              <span className="
                mt-5 inline-flex items-center gap-3
                text-sm font-medium text-[#0C3028]
              ">
                {business.learnMore}
                <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </span>

            </Link>
          ))}

        </div>

      </section>

      {/* QUALITY AND LOCAL SUPPORT */}

      <section className="border-y border-[#E1E8E3] bg-[#F5F7F5]">

        <div className={`${CONTAINER} py-12 sm:py-16`}>

          <div className="
            grid grid-cols-1 items-center gap-8
            lg:grid-cols-2 lg:gap-14
          ">

            <div className="
              relative aspect-[4/3] w-full
              overflow-hidden rounded-xl bg-white
            ">
              <Image
                src={ABOUT_IMAGES.partnership}
                alt={quality.imageAlt}
                fill
                quality={90}
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-contain"
              />
            </div>

            <div className="min-w-0">

              <h2 className="
                text-3xl font-semibold leading-tight
                tracking-tight text-[#0C3028] md:text-4xl
              ">
                {quality.title}
              </h2>

              <p className="mt-4 text-base leading-8 text-[#64736B]">
                {quality.paragraphs[0]}
              </p>

              <div className="mt-6 divide-y divide-[#DCE5DF]">

                {ABOUT_ADVANTAGES.map((item) => {
                  const Icon = ICONS[item.icon];

                  return (
                    <article
                      key={item.title}
                      className="flex items-start gap-4 py-5"
                    >

                      <div className="
                        flex h-11 w-11 shrink-0 items-center
                        justify-center rounded-lg
                        bg-[#E5EEE9] text-[#557D6C]
                      ">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>

                      <div className="min-w-0">

                        <h3 className="font-semibold text-[#0C3028]">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-sm leading-7 text-[#64736B]">
                          {item.desc}
                        </p>

                      </div>

                    </article>
                  );
                })}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* PRODUCT CERTIFICATES */}

      {ABOUT_CERTIFICATES.length > 0 && (
        <section className="bg-white">
          <Certificates certs={ABOUT_CERTIFICATES} />
        </section>
      )}

    </div>
  );
}
