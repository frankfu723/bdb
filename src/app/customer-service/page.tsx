import Link from 'next/link';
import type { Metadata } from 'next';

import { IS_CHINA } from '@/config/site';
import TaiwanCustomerServicePage from './TaiwanCustomerServicePage';

import {
  QuestionMarkCircleIcon,
  ShieldCheckIcon,
  DocumentCheckIcon,
  ChatBubbleLeftRightIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
} from '@heroicons/react/24/outline';

import CustomerServiceFAQ from '@/components/faq/CustomerServiceFAQ';
import Contraindications from '@/components/Contraindications';
import Certificates from '@/components/Certificates';
import ContactSection from '@/components/ContactSection';

import {
  CUSTOMER_SERVICE_CONTENT,
  CUSTOMER_SERVICE_LINKS,
} from '@/data/regional/customer-service';

import {
  ABOUT_CERTIFICATES,
} from '@/data/regional/about';

// ==================================================
// SEO METADATA
// ==================================================

export const metadata: Metadata =
  CUSTOMER_SERVICE_CONTENT.metadata;

// ==================================================
// ICON MAPPING
// ==================================================

const SUPPORT_ICONS = {
  faq: QuestionMarkCircleIcon,

  safety: ShieldCheckIcon,

  certificates: DocumentCheckIcon,

  contact: ChatBubbleLeftRightIcon,
};

// ==================================================
// SHARED STYLES
// ==================================================

const CONTAINER =
  'mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12';

const SECTION_SPACING =
  'py-16 sm:py-20 lg:py-24';

// ==================================================
// SHARED COMPONENTS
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

      <div className="flex items-center gap-3">

        <span
          aria-hidden="true"
          className="h-px w-7 shrink-0 bg-[#557D6C]"
        />

        <p
          className="
            text-[11px] font-semibold uppercase
            tracking-[0.2em] text-[#557D6C]
            sm:text-xs
          "
        >
          {eyebrow}
        </p>

      </div>

      <h2
        className="
          mt-5 text-[30px] font-semibold
          leading-[1.4] tracking-tight
          text-[#0C3028]
          sm:text-[36px] lg:text-[40px]
        "
      >
        {title}
      </h2>

      {description && (
        <p
          className="
            mt-5 text-base leading-[1.95]
            text-[#64736B]
            sm:text-[17px]
          "
        >
          {description}
        </p>
      )}

    </div>
  );
}

// ==================================================
// CUSTOMER SERVICE PAGE
// ==================================================

export default function CustomerServicePage() {
  if (!IS_CHINA) {
    return <TaiwanCustomerServicePage />;
  }

  const {
    breadcrumb,
    contact,
    hero,
    support,
    navigation,
    faq,
    cta,
    contactNotice,
  } = CUSTOMER_SERVICE_CONTENT;

  return (
    <div className="w-full bg-white font-sans text-[#33443D]">

      {/* ==================================================
          01. PAGE HERO
      ================================================== */}

      <section className="border-b border-[#E1E8E3] bg-[#F1F5F2]">

        <div className={`${CONTAINER} py-14 sm:py-20 lg:py-24`}>

          {/* Breadcrumb */}

          <nav
            aria-label={breadcrumb.ariaLabel}
            className="
              mb-10 flex flex-wrap items-center
              gap-3 text-xs text-[#64736B]
            "
          >

            <Link
              href="/"
              className="transition-colors hover:text-[#0C3028]"
            >
              {breadcrumb.home}
            </Link>

            <span aria-hidden="true">/</span>

            <span
              aria-current="page"
              className="font-medium text-[#0C3028]"
            >
              {breadcrumb.current}
            </span>

          </nav>

          {/* Hero Content */}

          <div
            className="
              grid items-center gap-10
              lg:grid-cols-[1.5fr_0.8fr]
              lg:gap-20
            "
          >

            {/* Left Content */}

            <div className="min-w-0">

              <div className="flex items-center gap-3">

                <span
                  aria-hidden="true"
                  className="h-px w-8 shrink-0 bg-[#557D6C]"
                />

                <p
                  className="
                    text-[11px] font-semibold
                    uppercase tracking-[0.22em]
                    text-[#557D6C]
                    sm:text-xs
                  "
                >
                  {hero.eyebrow}
                </p>

              </div>

              <h1
                className="
                  mt-6 text-[40px] font-semibold
                  leading-[1.3] tracking-tight
                  text-[#0C3028]
                  sm:text-[50px] lg:text-[58px]
                "
              >
                {hero.title}
              </h1>

              <p
                className="
                  mt-5 text-xl font-medium
                  leading-relaxed text-[#557D6C]
                  sm:text-[25px]
                "
              >
                {hero.subtitle}
              </p>

              <p
                className="
                  mt-6 max-w-2xl
                  text-base leading-[1.95]
                  text-[#64736B]
                  sm:text-[17px]
                "
              >
                {hero.description}
              </p>

              {/* Hero Buttons */}

              <div className="mt-8 flex flex-wrap gap-3">

                <Link
                  href="#faq"
                  className="
                    group inline-flex items-center
                    justify-center gap-5
                    whitespace-nowrap rounded-sm
                    bg-[#0C3028] px-6 py-3.5
                    text-[15px] font-semibold text-white
                    transition-colors duration-200
                    hover:bg-[#245344]
                  "
                >

                  {hero.faqButton}

                  <ArrowRightIcon
                    aria-hidden="true"
                    className="
                      h-[18px] w-[18px]
                      transition-transform duration-200
                      group-hover:translate-x-1
                      motion-reduce:transition-none
                    "
                  />

                </Link>

                {contact && (
                  <Link
                    href="#contact"
                    className="
                      inline-flex items-center
                      justify-center gap-5
                      whitespace-nowrap rounded-sm
                      border border-[#0C3028]
                      px-6 py-3.5 text-[15px]
                      font-medium
                      text-[#0C3028]
                      transition-colors duration-200
                      hover:bg-[#DCE8E1]
                    "
                  >

                    {hero.contactButton}

                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className="h-4 w-4"
                    />

                  </Link>
                )}

              </div>

            </div>

            {/* Right Support Information */}

            <div
              className="
                rounded-md border border-[#DCE5DF]
                bg-white p-6
                sm:p-8 lg:p-9
              "
            >

              <div className="flex items-center gap-4">

                <div
                  className="
                    flex h-14 w-14 shrink-0
                    items-center justify-center
                    rounded-md bg-[#EDF3EF]
                    text-[#557D6C]
                  "
                >

                  <ChatBubbleLeftRightIcon
                    aria-hidden="true"
                    className="h-7 w-7"
                  />

                </div>

                <div>

                  <p
                    className="
                      text-[11px] font-semibold
                      uppercase tracking-[0.15em]
                      text-[#557D6C]
                    "
                  >
                    {support.eyebrow}
                  </p>

                  <h2 className="mt-2 text-xl font-semibold text-[#0C3028]">
                    {support.title}
                  </h2>

                </div>

              </div>

              <p
                className="
                  mt-6 text-[15px]
                  leading-[1.9] text-[#64736B]
                "
              >
                {support.description}
              </p>

              {/* Contact Information */}

              {contact && (
                <>

                  <div className="mt-6 space-y-5 border-t border-[#E1E8E3] pt-6">

                    {contact.phone && (
                      <div>

                        <p className="text-xs font-medium text-[#64736B]">
                          {support.phoneLabel}
                        </p>

                        <a
                          href={contact.phoneHref || undefined}
                          className="
                            mt-2 inline-block text-2xl
                            font-semibold tracking-tight
                            tabular-nums text-[#0C3028]
                            transition-colors
                            hover:text-[#557D6C]
                          "
                        >
                          {contact.phone}
                        </a>

                      </div>
                    )}

                    {contact.businessHours && (
                      <div>

                        <p className="text-xs font-medium text-[#64736B]">
                          {support.hoursLabel}
                        </p>

                        <p className="mt-2 text-[15px] font-medium text-[#0C3028]">
                          {contact.businessHours}
                        </p>

                        {contact.businessHoursNote && (
                          <p className="mt-1 text-xs text-[#64736B]">
                            {contact.businessHoursNote}
                          </p>
                        )}

                      </div>
                    )}

                  </div>

                  {/* Contact Button */}

                  {contact.href && (
                    <a
                      href={contact.href}
                      target={
                        contact.external
                          ? '_blank'
                          : undefined
                      }
                      rel={
                        contact.external
                          ? 'noopener noreferrer'
                          : undefined
                      }
                      className="
                        group mt-7 flex w-full
                        items-center justify-between gap-4
                        rounded-sm border border-[#DCE5DF]
                        px-5 py-3.5
                        text-sm font-semibold
                        text-[#0C3028]
                        transition-colors duration-200
                        hover:border-[#91B6A7]
                        hover:bg-[#F1F5F2]
                      "
                    >

                      {support.contactLabel}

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

                    </a>
                  )}

                </>
              )}

            </div>

          </div>

        </div>

      </section>

      {/* ==================================================
          02. QUICK SUPPORT NAVIGATION
      ================================================== */}

      <section className={`bg-white ${SECTION_SPACING}`}>

        <div className={CONTAINER}>

          <SectionHeading
            eyebrow={navigation.eyebrow}
            title={navigation.title}
            description={navigation.description}
          />

          <div
            className={`
              mt-10 grid grid-cols-1 gap-5
              sm:grid-cols-2 lg:mt-12 lg:gap-6
              ${
                CUSTOMER_SERVICE_LINKS.length > 2
                  ? 'lg:grid-cols-4'
                  : 'lg:grid-cols-2'
              }
            `}
          >

            {CUSTOMER_SERVICE_LINKS.map((item) => {
              const Icon = SUPPORT_ICONS[item.icon];

              return (
                <Link
                  key={item.number}
                  href={item.href}
                  className="
                    group flex h-full min-w-0
                    flex-col rounded-md
                    border border-[#DCE5DF]
                    bg-white p-6
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-[#91B6A7]
                    hover:shadow-[0_8px_30px_rgba(12,48,40,0.06)]
                    motion-reduce:transform-none
                    motion-reduce:transition-none
                  "
                >

                  {/* Icon */}

                  <div className="flex items-center justify-between gap-3">

                    <div
                      className="
                        flex h-12 w-12 shrink-0
                        items-center justify-center
                        rounded-md bg-[#F1F5F2]
                        text-[#557D6C]
                        transition-colors duration-200
                        group-hover:bg-[#E1EBE5]
                      "
                    >

                      <Icon
                        aria-hidden="true"
                        className="h-6 w-6"
                      />

                    </div>

                    <span
                      className="
                        text-xs font-medium
                        tabular-nums tracking-wider
                        text-[#87978E]
                      "
                    >
                      / {item.number}
                    </span>

                  </div>

                  {/* Title */}

                  <h3
                    className="
                      mt-6 text-[20px] font-semibold
                      leading-relaxed tracking-tight
                      text-[#0C3028]
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      mt-2 min-h-[36px]
                      text-xs leading-relaxed
                      text-[#64736B]
                    "
                  >
                    {item.en}
                  </p>

                  {/* Description */}

                  <p
                    className="
                      mt-4 flex-1 text-[15px]
                      leading-[1.9] text-[#64736B]
                    "
                  >
                    {item.desc}
                  </p>

                  {/* Bottom Link */}

                  <div
                    className="
                      mt-6 flex items-center
                      justify-between gap-3
                      border-t border-[#E1E8E3]
                      pt-4
                    "
                  >

                    <span className="text-sm font-semibold text-[#0C3028]">
                      {navigation.viewButton}
                    </span>

                    <ArrowRightIcon
                      aria-hidden="true"
                      className="
                        h-[18px] w-[18px]
                        shrink-0 text-[#557D6C]
                        transition-transform duration-200
                        group-hover:translate-x-1
                        motion-reduce:transition-none
                      "
                    />

                  </div>

                </Link>
              );
            })}

          </div>

        </div>

      </section>

      {/* ==================================================
          03. FAQ
      ================================================== */}

      <section
        id="faq"
        className={`
          scroll-mt-28 border-y
          border-[#E1E8E3] bg-[#F5F7F5]
          ${SECTION_SPACING}
        `}
      >

        <div className={CONTAINER}>

          <SectionHeading
            eyebrow={faq.eyebrow}
            title={faq.title}
            description={faq.description}
          />

          <div className="mt-8 lg:mt-10">

            <CustomerServiceFAQ />

          </div>

          <p className="mt-5 text-[13px] leading-[1.9] text-[#64736B]">
            {faq.notice}
          </p>

        </div>

      </section>

      {/* ==================================================
          04. SAFETY & PRECAUTIONS
      ================================================== */}

      <section
        id="precautions"
        className="scroll-mt-28 bg-white"
      >

        <Contraindications />

      </section>

      {/* ==================================================
          05. QUALITY & CERTIFICATION
      ================================================== */}

      {ABOUT_CERTIFICATES.length > 0 && (
        <section
          id="certifications"
          className="scroll-mt-28 border-t border-[#E1E8E3] bg-white"
        >

          <Certificates certs={ABOUT_CERTIFICATES} />

        </section>
      )}

      {/* ==================================================
          06. SUPPORT CTA
      ================================================== */}

      {contact && (
        <section className="border-y border-[#DCE5DF] bg-[#EDF3EF]">

          <div
            className={`
              ${CONTAINER}
              flex flex-col items-start
              justify-between gap-7 py-12
              md:flex-row md:items-center
              lg:py-14
            `}
          >

            <div className="max-w-2xl">

              <p
                className="
                  text-[11px] font-semibold
                  uppercase tracking-[0.2em]
                  text-[#557D6C]
                "
              >
                {cta.eyebrow}
              </p>

              <h2
                className="
                  mt-4 text-[28px] font-semibold
                  leading-relaxed tracking-tight
                  text-[#0C3028]
                  sm:text-[34px]
                "
              >
                {cta.title}
              </h2>

              <p
                className="
                  mt-4 text-[15px] leading-[1.9]
                  text-[#64736B]
                  sm:text-base
                "
              >
                {cta.description}
              </p>

            </div>

            {contact.href && (
              <a
                href={contact.href}
                target={
                  contact.external
                    ? '_blank'
                    : undefined
                }
                rel={
                  contact.external
                    ? 'noopener noreferrer'
                    : undefined
                }
                className="
                  group inline-flex w-full shrink-0
                  items-center justify-between gap-10
                  whitespace-nowrap rounded-sm
                  bg-[#0C3028] px-6 py-4
                  text-[15px] font-semibold text-white
                  transition-colors duration-200
                  hover:bg-[#245344]
                  sm:w-auto sm:min-w-[200px]
                "
              >

                {cta.contactButton}

                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="
                    h-4 w-4 shrink-0
                    transition-transform duration-200
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                    motion-reduce:transition-none
                  "
                />

              </a>
            )}

          </div>

        </section>
      )}

      {/* ==================================================
          07. CONTACT FORM
      ================================================== */}

      <section
        id="contact"
        className="scroll-mt-28 bg-white"
      >

        {contact ? (
          <ContactSection />
        ) : (
          <div className={`${CONTAINER} py-12 sm:py-16`}>

            <h2 className="text-2xl font-semibold text-[#0C3028]">
              {contactNotice.title}
            </h2>

            <p className="mt-4 text-[15px] leading-relaxed text-[#64736B]">
              {contactNotice.description}
            </p>

          </div>
        )}

      </section>

    </div>
  );
}