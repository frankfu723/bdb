import { LEGAL_CONTENT } from '@/data/regional/legal';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  InformationCircleIcon,
} from '@heroicons/react/24/outline';

export const metadata: Metadata = {
  title: LEGAL_CONTENT.disclaimerMetaTitle,
  description:
    LEGAL_CONTENT.disclaimerMetaDesc,
};

// ==================================================
// DISCLAIMER CONTENT
// ==================================================

const DISCLAIMER_SECTIONS = [
  {
    number: '01',
    title: LEGAL_CONTENT.generalTitle,
    en: 'General Information',
    paragraphs: [
      LEGAL_CONTENT.general1,
      LEGAL_CONTENT.general2,
    ],
  },
  {
    number: '02',
    title: LEGAL_CONTENT.medicalTitle,
    en: 'Medical Disclaimer',
    paragraphs: [
      LEGAL_CONTENT.medical1,
      LEGAL_CONTENT.medical2,
      LEGAL_CONTENT.medical3,
    ],
  },
  {
    number: '03',
    title: LEGAL_CONTENT.limitationsTitle,
    en: 'Product Function & Limitations',
    paragraphs: [
      LEGAL_CONTENT.limitations1,
      LEGAL_CONTENT.limitations2,
      LEGAL_CONTENT.limitations3,
      LEGAL_CONTENT.limitations4,
    ],
  },
  {
    number: '04',
    title: LEGAL_CONTENT.researchTitle,
    en: 'Research & Educational Content',
    paragraphs: [
      LEGAL_CONTENT.research1,
      LEGAL_CONTENT.research2,
      LEGAL_CONTENT.research3,
    ],
  },
  {
    number: '05',
    title: LEGAL_CONTENT.externalTitle,
    en: 'Product Information & External Content',
    paragraphs: [
      LEGAL_CONTENT.external1,
      LEGAL_CONTENT.external2,
      LEGAL_CONTENT.external3,
    ],
  },
  {
    number: '06',
    title: LEGAL_CONTENT.liabilityTitle,
    en: 'Liability & Updates',
    paragraphs: [
      LEGAL_CONTENT.liability1,
      LEGAL_CONTENT.liability2,
      LEGAL_CONTENT.liability3,
    ],
  },
];

// ==================================================
// SHARED STYLES
// ==================================================

const CONTAINER =
  'mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12';

// ==================================================
// DISCLAIMER PAGE
// ==================================================

export default function DisclaimerPage() {
  return (
    <main className="w-full bg-white font-sans text-[#33443D]">

      {/* ==================================================
          01. PAGE HEADER
      ================================================== */}

      <section className="border-b border-[#E1E8E3] bg-[#F1F5F2]">

        <div className={`${CONTAINER} py-14 sm:py-20 lg:py-24`}>

          {/* Breadcrumb */}

          <nav
            aria-label={LEGAL_CONTENT.breadcrumb}
            className="
              mb-10 flex flex-wrap items-center
              gap-3 text-xs text-[#64736B]
            "
          >
            <Link
              href="/"
              className="transition-colors hover:text-[#0C3028]"
            >
              {LEGAL_CONTENT.home}
            </Link>

            <span aria-hidden="true">/</span>

            <span
              aria-current="page"
              className="font-medium text-[#0C3028]"
            >
              {LEGAL_CONTENT.disclaimer}
            </span>
          </nav>

          {/* Page Title */}

          <div className="max-w-4xl">

            <div className="flex items-center gap-3">

              <span
                aria-hidden="true"
                className="h-px w-8 shrink-0 bg-[#557D6C]"
              />

              <p
                className="
                  text-[11px] font-semibold
                  uppercase tracking-[0.22em]
                  text-[#557D6C] sm:text-xs
                "
              >
                Legal Information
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
              {LEGAL_CONTENT.disclaimer}
            </h1>

            <p
              className="
                mt-4 text-sm font-medium
                tracking-[0.08em]
                text-[#557D6C] sm:text-base
              "
            >
              Disclaimer
            </p>

            <p
              className="
                mt-6 max-w-3xl text-base
                leading-[1.95] text-[#64736B]
                sm:text-[17px]
              "
            >
              {LEGAL_CONTENT.disclaimerIntro}
            </p>

          </div>

        </div>

      </section>

      {/* ==================================================
          02. DISCLAIMER CONTENT
      ================================================== */}

      <section className="bg-white py-12 sm:py-16 lg:py-20">

        <div className={CONTAINER}>

          <div
            className="
              grid items-start gap-12
              lg:grid-cols-[240px_minmax(0,1fr)]
              lg:gap-16
            "
          >

            {/* ==========================================
                LEFT — TABLE OF CONTENTS
            ========================================== */}

            <aside className="lg:sticky lg:top-28">

              <nav
                aria-label={LEGAL_CONTENT.disclaimerToc}
                className="
                  rounded-md border border-[#E1E8E3]
                  bg-[#F8FAF8] p-5 sm:p-6
                "
              >

                <p
                  className="
                    text-[11px] font-semibold uppercase
                    tracking-[0.18em] text-[#557D6C]
                  "
                >
                  Contents
                </p>

                <h2 className="mt-3 text-lg font-semibold text-[#0C3028]">
                  {LEGAL_CONTENT.contents}
                </h2>

                <div className="mt-5 border-t border-[#E1E8E3] pt-4">

                  <ul className="space-y-1">

                    {DISCLAIMER_SECTIONS.map((item) => (
                      <li key={item.number}>

                        <Link
                          href={`#disclaimer-${item.number}`}
                          className="
                            group flex items-start gap-3
                            rounded-sm px-2 py-3
                            text-[14px] leading-relaxed
                            text-[#64736B]
                            transition-colors duration-200
                            hover:bg-[#E9F0EB]
                            hover:text-[#0C3028]
                          "
                        >

                          <span
                            className="
                              shrink-0 pt-0.5 text-xs
                              font-medium tabular-nums
                              text-[#557D6C]
                            "
                          >
                            {item.number}
                          </span>

                          <span>{item.title}</span>

                        </Link>

                      </li>
                    ))}

                  </ul>

                </div>

              </nav>

            </aside>

            {/* ==========================================
                RIGHT — LEGAL CONTENT
            ========================================== */}

            <div className="min-w-0">

              {/* Important Notice */}

              <div
                className="
                  flex items-start gap-4
                  rounded-md border border-[#DCE5DF]
                  bg-[#F5F8F6] p-5 sm:p-6
                "
              >

                <InformationCircleIcon
                  aria-hidden="true"
                  className="mt-0.5 h-6 w-6 shrink-0 text-[#557D6C]"
                />

                <div>

                  <h2 className="text-[15px] font-semibold text-[#0C3028]">
                    {LEGAL_CONTENT.important}
                  </h2>

                  <p
                    className="
                      mt-2 text-[14px]
                      leading-[1.95] text-[#64736B]
                    "
                  >
                    {LEGAL_CONTENT.importantNote}
                  </p>

                </div>

              </div>

              {/* Disclaimer Sections */}

              <div className="mt-10 sm:mt-12">

                {DISCLAIMER_SECTIONS.map((item) => (
                  <article
                    key={item.number}
                    id={`disclaimer-${item.number}`}
                    className="
                      scroll-mt-28
                      border-b border-[#E1E8E3]
                      py-8 first:pt-0
                      last:border-b-0
                      sm:py-10
                    "
                  >

                    {/* Section Heading */}

                    <div className="flex items-start gap-4 sm:gap-5">

                      <span
                        className="
                          mt-1 flex h-9 w-9 shrink-0
                          items-center justify-center
                          rounded-sm bg-[#EDF3EF]
                          text-[13px] font-semibold
                          tabular-nums text-[#557D6C]
                          sm:h-11 sm:w-11
                        "
                      >
                        {item.number}
                      </span>

                      <div className="min-w-0">

                        <h2
                          className="
                            text-[23px] font-semibold
                            leading-relaxed tracking-tight
                            text-[#0C3028]
                            sm:text-[27px]
                          "
                        >
                          {item.title}
                        </h2>

                        <p
                          className="
                            mt-1.5 text-[12px]
                            font-medium tracking-wide
                            text-[#557D6C]
                            sm:text-[13px]
                          "
                        >
                          {item.en}
                        </p>

                      </div>

                    </div>

                    {/* Paragraphs */}

                    <div
                      className="
                        mt-6 space-y-5
                        text-[15px] leading-[2]
                        text-[#64736B]
                        sm:text-base
                      "
                    >

                      {item.paragraphs.map((paragraph, index) => (
                        <p key={index}>
                          {paragraph}
                        </p>
                      ))}

                    </div>

                  </article>
                ))}

              </div>

              {/* ==========================================
                  CONTACT INFORMATION
              ========================================== */}

              <div
                className="
                  mt-8 rounded-md
                  border border-[#E1E8E3]
                  bg-[#F5F7F5]
                  p-6 sm:p-8
                "
              >

                <p
                  className="
                    text-[11px] font-semibold
                    uppercase tracking-[0.18em]
                    text-[#557D6C]
                  "
                >
                  Contact Information
                </p>

                <h2
                  className="
                    mt-3 text-xl font-semibold
                    tracking-tight text-[#0C3028]
                    sm:text-2xl
                  "
                >
                  {LEGAL_CONTENT.contactTitle}
                </h2>

                <p
                  className="
                    mt-4 text-[15px] leading-[1.95]
                    text-[#64736B]
                  "
                >
                  {LEGAL_CONTENT.contactDesc}
                </p>

                <Link
                  href="/customer-service"
                  className="
                    group mt-6 inline-flex items-center
                    gap-4 rounded-sm bg-[#0C3028]
                    px-5 py-3 text-sm font-semibold
                    text-white transition-colors duration-200
                    hover:bg-[#245344]
                  "
                >
                  {LEGAL_CONTENT.customerService}

                  <ArrowUpRightIcon
                    aria-hidden="true"
                    className="
                      h-4 w-4 transition-transform duration-200
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5
                      motion-reduce:transition-none
                    "
                  />

                </Link>

              </div>

              {/* Company Information */}

              <div
                className="
                  mt-10 border-t border-[#E1E8E3]
                  pt-7
                "
              >

                <p className="text-[15px] font-semibold text-[#0C3028]">
                  {LEGAL_CONTENT.companyName}
                </p>

                {LEGAL_CONTENT.companyEnglishName && (
                <p className="mt-2 text-sm text-[#64736B]">
                  {LEGAL_CONTENT.companyEnglishName}
                </p>
                )}

              </div>

              {/* Back to Home */}

              <Link
                href="/"
                className="
                  group mt-8 inline-flex items-center
                  gap-3 text-sm font-medium
                  text-[#557D6C]
                  transition-colors duration-200
                  hover:text-[#0C3028]
                "
              >

                <ArrowLeftIcon
                  aria-hidden="true"
                  className="
                    h-4 w-4 transition-transform duration-200
                    group-hover:-translate-x-1
                    motion-reduce:transition-none
                  "
                />

                {LEGAL_CONTENT.backHome}

              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
