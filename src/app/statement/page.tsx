import { LEGAL_CONTENT } from '@/data/regional/legal';
import Link from 'next/link';
import type { Metadata } from 'next';

import {
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  ArrowUpRightIcon,
  ArrowLeftIcon,
} from '@heroicons/react/24/outline';

export const metadata: Metadata = {
  title: LEGAL_CONTENT.statementMetaTitle,
  description:
    LEGAL_CONTENT.statementMetaDesc,
};

// ==================================================
// SHARED STYLES
// ==================================================

const CONTAINER =
  'mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12';

const PARAGRAPH =
  'text-[15px] leading-[2] text-[#64736B] sm:text-base';

// ==================================================
// NAVIGATION
// ==================================================

const CONTENTS = [
  {
    number: '01',
    title: LEGAL_CONTENT.productSafety,
    id: 'product-safety',
  },
  {
    number: '02',
    title: LEGAL_CONTENT.oxygenConcentration,
    id: 'oxygen-concentration',
  },
  {
    number: '03',
    title: LEGAL_CONTENT.oxygenPressure,
    id: 'oxygen-pressure',
  },
  {
    number: '04',
    title: LEGAL_CONTENT.safetyGuidelines,
    id: 'safety-guidelines',
  },
  {
    number: '05',
    title: LEGAL_CONTENT.references,
    id: 'references',
  },
];

// ==================================================
// OXYGEN CONCENTRATION
// ==================================================

const OXYGEN_LEVELS = [
  {
    value: LEGAL_CONTENT.ambientValue,
    title: LEGAL_CONTENT.ambientTitle,
    en: 'Ambient Air',
    description:
      LEGAL_CONTENT.ambientDesc,
    color: 'text-[#0C3028]',
    background: 'bg-[#F1F5F2]',
  },
  {
    value: '> 23.5%',
    title: LEGAL_CONTENT.enrichedTitle,
    en: 'Oxygen-Enriched Atmosphere',
    description:
      LEGAL_CONTENT.enrichedDesc,
    color: 'text-amber-800',
    background: 'bg-amber-50',
  },
  {
    value: '> 40%',
    title: LEGAL_CONTENT.highOxygenTitle,
    en: 'High Oxygen Concentration',
    description:
      LEGAL_CONTENT.highOxygenDesc,
    color: 'text-red-800',
    background: 'bg-red-50',
  },
];

// ==================================================
// SAFETY GUIDELINES
// ==================================================

const SAFETY_GUIDELINES = [
  {
    title: LEGAL_CONTENT.guideline1Title,
    desc: LEGAL_CONTENT.guideline1Desc,
  },
  {
    title: LEGAL_CONTENT.guideline2Title,
    desc: LEGAL_CONTENT.guideline2Desc,
  },
  {
    title: LEGAL_CONTENT.guideline3Title,
    desc: LEGAL_CONTENT.guideline3Desc,
  },
  {
    title: LEGAL_CONTENT.guideline4Title,
    desc: LEGAL_CONTENT.guideline4Desc,
  },
  {
    title: LEGAL_CONTENT.guideline5Title,
    desc: LEGAL_CONTENT.guideline5Desc,
  },
];

// ==================================================
// REFERENCE SOURCES
// ==================================================

const REFERENCES = [
  {
    organization: 'NASA',
    title: 'Oxygen Compatibility Assessment and Hazards Evaluation',
    description:
      LEGAL_CONTENT.nasaDesc,
    href: 'https://www.nasa.gov/centers-and-facilities/white-sands/oxygen-compatibility-assessment-and-hazards-evaluation/',
  },
  {
    organization: 'NFPA',
    title: 'NFPA 99 — Health Care Facilities Code',
    description:
      LEGAL_CONTENT.nfpaDesc,
    href: 'https://www.nfpa.org/',
  },
  {
    organization: 'OSHA',
    title: 'Occupational Safety and Health Standards',
    description:
      LEGAL_CONTENT.oshaDesc,
    href: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1202',
  },
];

// ==================================================
// SHARED SECTION COMPONENT
// ==================================================

function StatementSection({
  id,
  number,
  title,
  en,
  children,
}: {
  id: string;
  number: string;
  title: string;
  en: string;
  children: React.ReactNode;
}) {
  return (
    <article
      id={id}
      className="
        scroll-mt-28 border-b
        border-[#E1E8E3]
        py-10 first:pt-0
        last:border-b-0
        sm:py-12
      "
    >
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
          {number}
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
            {title}
          </h2>

          <p
            className="
              mt-1.5 text-[12px]
              font-medium tracking-wide
              text-[#557D6C]
              sm:text-[13px]
            "
          >
            {en}
          </p>

        </div>

      </div>

      <div className="mt-7 space-y-5">
        {children}
      </div>

    </article>
  );
}

// ==================================================
// STATEMENT PAGE
// ==================================================

export default function StatementPage() {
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
              {LEGAL_CONTENT.statement}
            </span>

          </nav>

          {/* Page Heading */}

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
                Safety &amp; Legal Information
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
              {LEGAL_CONTENT.statement}
            </h1>

            <p
              className="
                mt-4 text-sm font-medium
                tracking-[0.08em]
                text-[#557D6C] sm:text-base
              "
            >
              Safety Statement
            </p>

            <p
              className="
                mt-6 max-w-3xl text-base
                leading-[1.95] text-[#64736B]
                sm:text-[17px]
              "
            >
              {LEGAL_CONTENT.statementIntro}
            </p>

          </div>

        </div>

      </section>

      {/* ==================================================
          02. STATEMENT CONTENT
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
                aria-label={LEGAL_CONTENT.statementToc}
                className="
                  rounded-md border border-[#E1E8E3]
                  bg-[#F8FAF8] p-5 sm:p-6
                "
              >

                <p
                  className="
                    text-[11px] font-semibold
                    uppercase tracking-[0.18em]
                    text-[#557D6C]
                  "
                >
                  Contents
                </p>

                <h2 className="mt-3 text-lg font-semibold text-[#0C3028]">
                  {LEGAL_CONTENT.contents}
                </h2>

                <ul className="mt-5 space-y-1 border-t border-[#E1E8E3] pt-4">

                  {CONTENTS.map((item) => (
                    <li key={item.id}>

                      <Link
                        href={`#${item.id}`}
                        className="
                          flex items-start gap-3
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

              </nav>

            </aside>

            {/* ==========================================
                RIGHT — STATEMENT CONTENT
            ========================================== */}

            <div className="min-w-0">

              {/* Safety Notice */}

              <div
                className="
                  flex items-start gap-4
                  rounded-md border border-[#DCE5DF]
                  bg-[#F5F8F6] p-5 sm:p-6
                "
              >

                <ShieldCheckIcon
                  aria-hidden="true"
                  className="mt-0.5 h-7 w-7 shrink-0 text-[#557D6C]"
                />

                <div>

                  <h2 className="text-base font-semibold text-[#0C3028]">
                    {LEGAL_CONTENT.principleTitle}
                  </h2>

                  <p className="mt-2 text-[14px] leading-[1.95] text-[#64736B]">
                    {LEGAL_CONTENT.principleDesc}
                  </p>

                </div>

              </div>

              <div className="mt-10 sm:mt-12">

                {/* ======================================
                    01. PRODUCT SAFETY
                ====================================== */}

                <StatementSection
                  id="product-safety"
                  number="01"
                  title={LEGAL_CONTENT.productSafety}
                  en="Product Safety & Design Principles"
                >

                  <p className={PARAGRAPH}>
                    {LEGAL_CONTENT.productDesc1}
                  </p>

                  <p className={PARAGRAPH}>
                    {LEGAL_CONTENT.productDesc2}
                  </p>

                  {/* Safety Factors */}

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

                    {[
                      LEGAL_CONTENT.pressureManagement,
                      LEGAL_CONTENT.oxygenManagement,
                      LEGAL_CONTENT.equipmentControl,
                      LEGAL_CONTENT.usageSafety,
                    ].map((item) => (
                      <div
                        key={item}
                        className="
                          flex min-w-0 flex-col
                          items-center justify-center
                          rounded-md border border-[#DCE5DF]
                          bg-[#F5F8F6] px-3 py-6
                          text-center
                        "
                      >

                        <ShieldCheckIcon
                          aria-hidden="true"
                          className="h-6 w-6 text-[#557D6C]"
                        />

                        <p className="mt-3 text-sm font-medium text-[#0C3028]">
                          {item}
                        </p>

                      </div>
                    ))}

                  </div>

                  <p className={PARAGRAPH}>
                    {LEGAL_CONTENT.parameterNote}
                  </p>

                </StatementSection>

                {/* ======================================
                    02. OXYGEN CONCENTRATION
                ====================================== */}

                <StatementSection
                  id="oxygen-concentration"
                  number="02"
                  title={LEGAL_CONTENT.oxygenConcentration}
                  en="Oxygen Concentration & Fire Risk"
                >

                  <p className={PARAGRAPH}>
                    {LEGAL_CONTENT.oxygenDesc}
                  </p>

                  {/* Oxygen Risk Cards */}

                  <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">

                    {OXYGEN_LEVELS.map((item) => (
                      <div
                        key={item.value}
                        className={`
                          flex h-full min-w-0
                          flex-col rounded-md
                          border border-[#E1E8E3]
                          p-5 sm:p-6
                          ${item.background}
                        `}
                      >

                        <p
                          className={`
                            text-[28px] font-semibold
                            tracking-tight tabular-nums
                            ${item.color}
                          `}
                        >
                          {item.value}
                        </p>

                        <h3
                          className={`
                            mt-4 text-[16px]
                            font-semibold
                            ${item.color}
                          `}
                        >
                          {item.title}
                        </h3>

                        <p className="mt-2 text-[12px] leading-relaxed text-[#64736B]">
                          {item.en}
                        </p>

                        <p className="mt-4 text-[14px] leading-[1.9] text-[#64736B]">
                          {item.description}
                        </p>

                      </div>
                    ))}

                  </div>

                  {/* Safety Clarification */}

                  <div
                    className="
                      flex items-start gap-3
                      rounded-md border border-amber-200
                      bg-amber-50 p-5
                    "
                  >

                    <ExclamationTriangleIcon
                      aria-hidden="true"
                      className="mt-0.5 h-6 w-6 shrink-0 text-amber-700"
                    />

                    <div>

                      <h3 className="text-sm font-semibold text-amber-900">
                        {LEGAL_CONTENT.riskTitle}
                      </h3>

                      <p className="mt-2 text-[14px] leading-[1.9] text-amber-900/80">
                        {LEGAL_CONTENT.riskDesc}
                      </p>

                    </div>

                  </div>

                </StatementSection>

                {/* ======================================
                    03. OXYGEN PARTIAL PRESSURE
                ====================================== */}

                <StatementSection
                  id="oxygen-pressure"
                  number="03"
                  title={LEGAL_CONTENT.oxygenPressure}
                  en="Pressure & Oxygen Partial Pressure"
                >

                  <p className={PARAGRAPH}>
                    {LEGAL_CONTENT.pressureDesc}
                  </p>

                  {/* Formula */}

                  <div
                    className="
                      rounded-md border border-[#DCE5DF]
                      bg-[#F1F5F2] p-6
                      sm:p-8
                    "
                  >

                    <p
                      className="
                        text-[11px] font-semibold
                        uppercase tracking-[0.18em]
                        text-[#557D6C]
                      "
                    >
                      Oxygen Partial Pressure
                    </p>

                    <h3 className="mt-4 text-xl font-semibold text-[#0C3028]">
                      {LEGAL_CONTENT.formulaTitle}
                    </h3>

                    <div
                      className="
                        mt-6 rounded-sm border
                        border-[#DCE5DF] bg-white
                        px-4 py-7 text-center
                      "
                    >

                      <p
                        className="
                          text-[20px] font-semibold
                          leading-relaxed tracking-tight
                          text-[#0C3028]
                          sm:text-[26px]
                        "
                      >
                        P<sub>O₂</sub> = F<sub>O₂</sub> × P<sub>abs</sub>
                      </p>

                      <p className="mt-4 text-sm text-[#64736B]">
                        {LEGAL_CONTENT.formula}
                      </p>

                    </div>

                    <div className="mt-6 space-y-3 text-sm leading-relaxed text-[#64736B]">

                      <p>
                        <strong className="font-semibold text-[#0C3028]">
                          P<sub>O₂</sub>
                        </strong>
                        {' — '}{LEGAL_CONTENT.partialPressureLong}
                      </p>

                      <p>
                        <strong className="font-semibold text-[#0C3028]">
                          F<sub>O₂</sub>
                        </strong>
                        {' — '}{LEGAL_CONTENT.oxygenFraction}
                      </p>

                      <p>
                        <strong className="font-semibold text-[#0C3028]">
                          P<sub>abs</sub>
                        </strong>
                        {' — '}{LEGAL_CONTENT.ambientPressure}
                      </p>

                    </div>

                  </div>

                  {/* Example Table */}

                  <div
                    className="
                      overflow-x-auto rounded-md
                      border border-[#DCE5DF]
                    "
                  >

                    <table className="w-full min-w-[340px] text-left">

                      <thead className="bg-[#F1F5F2]">

                        <tr className="text-sm font-semibold text-[#0C3028]">

                          <th scope="col" className="px-4 py-4 sm:px-6">
                            {LEGAL_CONTENT.absolutePressure}
                          </th>

                          <th scope="col" className="px-4 py-4 sm:px-6">
                            {LEGAL_CONTENT.concentration}
                          </th>

                          <th scope="col" className="px-4 py-4 sm:px-6">
                            {LEGAL_CONTENT.partialPressure}
                          </th>

                        </tr>

                      </thead>

                      <tbody className="divide-y divide-[#E1E8E3]">

                        {[
                          ['1.0 ATA', '21%', '0.210 ATA'],
                          ['1.2 ATA', '21%', '0.252 ATA'],
                          ['1.5 ATA', '21%', '0.315 ATA'],
                          ['2.0 ATA', '21%', '0.420 ATA'],
                        ].map(([pressure, oxygen, partialPressure]) => (
                          <tr
                            key={pressure}
                            className="
                              text-[14px] tabular-nums
                              text-[#64736B]
                            "
                          >

                            <td className="whitespace-nowrap px-4 py-4 sm:px-6">
                              {pressure}
                            </td>

                            <td className="px-4 py-4 sm:px-6">
                              {oxygen}
                            </td>

                            <td className="whitespace-nowrap px-4 py-4 font-medium text-[#0C3028] sm:px-6">
                              {partialPressure}
                            </td>

                          </tr>
                        ))}

                      </tbody>

                    </table>

                  </div>

                  <p className="text-[13px] leading-[1.9] text-[#64736B]">
                    {LEGAL_CONTENT.calculationNote}
                  </p>

                </StatementSection>

                {/* ======================================
                    04. SAFETY GUIDELINES
                ====================================== */}

                <StatementSection
                  id="safety-guidelines"
                  number="04"
                  title={LEGAL_CONTENT.safetyGuidelines}
                  en="Equipment Safety Guidelines"
                >

                  <p className={PARAGRAPH}>
                    {LEGAL_CONTENT.guidelinesIntro}
                  </p>

                  <div className="divide-y divide-[#E1E8E3] rounded-md border border-[#DCE5DF]">

                    {SAFETY_GUIDELINES.map((item) => (
                      <div
                        key={item.title}
                        className="flex items-start gap-4 p-5 sm:p-6"
                      >

                        <ShieldCheckIcon
                          aria-hidden="true"
                          className="mt-0.5 h-6 w-6 shrink-0 text-[#557D6C]"
                        />

                        <div className="min-w-0">

                          <h3 className="text-base font-semibold text-[#0C3028]">
                            {item.title}
                          </h3>

                          <p className="mt-3 text-[14px] leading-[1.95] text-[#64736B] sm:text-[15px]">
                            {item.desc}
                          </p>

                        </div>

                      </div>
                    ))}

                  </div>

                </StatementSection>

                {/* ======================================
                    05. REFERENCES
                ====================================== */}

                <StatementSection
                  id="references"
                  number="05"
                  title={LEGAL_CONTENT.references}
                  en="References & Scope of Application"
                >

                  <p className={PARAGRAPH}>
                    {LEGAL_CONTENT.referencesIntro}
                  </p>

                  <div className="space-y-4">

                    {REFERENCES.map((item) => (
                      <a
                        key={item.organization}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          group block rounded-md
                          border border-[#DCE5DF]
                          bg-white p-5
                          transition-colors duration-200
                          hover:border-[#91B6A7]
                          hover:bg-[#F8FAF8]
                          sm:p-6
                        "
                      >

                        <div className="flex items-start justify-between gap-4">

                          <div className="min-w-0">

                            <p className="text-xs font-semibold tracking-[0.15em] text-[#557D6C]">
                              {item.organization}
                            </p>

                            <h3 className="mt-3 text-[16px] font-semibold leading-relaxed text-[#0C3028]">
                              {item.title}
                            </h3>

                          </div>

                          <ArrowUpRightIcon
                            aria-hidden="true"
                            className="
                              h-5 w-5 shrink-0
                              text-[#557D6C]
                              transition-transform duration-200
                              group-hover:-translate-y-0.5
                              group-hover:translate-x-0.5
                              motion-reduce:transition-none
                            "
                          />

                        </div>

                        <p className="mt-4 text-[14px] leading-[1.9] text-[#64736B]">
                          {item.description}
                        </p>

                      </a>
                    ))}

                  </div>

                  {/* Reference Notice */}

                  <div
                    className="
                      flex items-start gap-3
                      rounded-md border border-[#E1E8E3]
                      bg-[#F5F8F6] p-5
                    "
                  >

                    <InformationCircleIcon
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#557D6C]"
                    />

                    <p className="text-[13px] leading-[1.95] text-[#64736B]">
                      {LEGAL_CONTENT.referenceNote}
                    </p>

                  </div>

                </StatementSection>

              </div>

              {/* ==========================================
                  SAFETY COMMITMENT
              ========================================== */}

              <div
                className="
                  mt-8 rounded-md
                  border border-[#DCE5DF]
                  bg-[#F1F5F2] p-6 sm:p-8
                "
              >

                <div className="flex items-start gap-4">

                  <div
                    className="
                      flex h-12 w-12 shrink-0
                      items-center justify-center
                      rounded-md bg-white
                      text-[#557D6C]
                    "
                  >

                    <ShieldCheckIcon
                      aria-hidden="true"
                      className="h-7 w-7"
                    />

                  </div>

                  <div>

                    <p
                      className="
                        text-[11px] font-semibold
                        uppercase tracking-[0.18em]
                        text-[#557D6C]
                      "
                    >
                      Our Commitment
                    </p>

                    <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#0C3028] sm:text-2xl">
                      {LEGAL_CONTENT.commitmentTitle}
                    </h2>

                  </div>

                </div>

                <p className="mt-6 text-[15px] leading-[1.95] text-[#64736B]">
                  {LEGAL_CONTENT.commitmentDesc}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">

                  <Link
                    href="/customer-service"
                    className="
                      inline-flex items-center gap-4
                      rounded-sm bg-[#0C3028]
                      px-5 py-3 text-sm font-semibold
                      text-white transition-colors
                      hover:bg-[#245344]
                    "
                  >
                    {LEGAL_CONTENT.support}

                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className="h-4 w-4"
                    />

                  </Link>

                  <Link
                    href="/disclaimer"
                    className="
                      inline-flex items-center gap-4
                      rounded-sm border border-[#0C3028]
                      px-5 py-3 text-sm font-medium
                      text-[#0C3028] transition-colors
                      hover:bg-[#DCE8E1]
                    "
                  >
                    {LEGAL_CONTENT.viewDisclaimer}
                  </Link>

                </div>

              </div>

              {/* Company Information */}

              <div className="mt-10 border-t border-[#E1E8E3] pt-7">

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
                    h-4 w-4 transition-transform
                    duration-200 group-hover:-translate-x-1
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
