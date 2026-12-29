import Link from 'next/link';

import { IS_CHINA } from '@/config/site';
import TaiwanPapersPage from '@/components/resources/TaiwanPapersPage';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import {
  DocumentTextIcon,
  ArrowUpRightIcon,
  InformationCircleIcon,
} from '@heroicons/react/24/outline';

import {
  PAPERS_CONTENT,
  PAPERS,
} from '@/data/regional/resources/papers';

import type {
  Paper,
} from '@/data/regional/resources/papers';

import {
  RESOURCE_AVAILABILITY,
} from '@/data/regional/resources';

// ==================================================
// SEO METADATA
// ==================================================

export const metadata: Metadata =
  PAPERS_CONTENT.metadata;

// ==================================================
// SHARED STYLES
// ==================================================

const CONTAINER =
  'mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12';

// ==================================================
// PAPER CARD
// ==================================================

function PaperCard({
  paper,
  index,
}: {
  paper: Paper;
  index: number;
}) {
  const { card } = PAPERS_CONTENT;

  return (
    <article
      className="
        group relative flex h-full min-w-0
        flex-col rounded-md
        border border-[#DCE5DF]
        bg-white p-6
        transition-all duration-300
        hover:-translate-y-1
        hover:border-[#91B6A7]
        hover:shadow-[0_8px_30px_rgba(12,48,40,0.06)]
        motion-reduce:transform-none
        motion-reduce:transition-none
        sm:p-8
      "
    >

      {/* CARD HEADER */}

      <div className="flex items-center justify-between gap-4">

        <div className="flex flex-wrap items-center gap-2">

          <span
            className="
              inline-flex items-center gap-2
              whitespace-nowrap rounded-sm
              bg-[#EDF3EF] px-3 py-2
              text-[13px] font-medium
              text-[#557D6C]
            "
          >

            <span
              aria-hidden="true"
              className="
                h-1.5 w-1.5 shrink-0
                rounded-full bg-[#557D6C]
              "
            />

            {paper.category}

          </span>

          <span
            className="
              whitespace-nowrap
              text-[13px] font-medium
              tabular-nums text-[#64736B]
            "
          >
            {paper.year}
          </span>

        </div>

        <span
          className="
            shrink-0 text-xs font-medium
            tabular-nums tracking-wider
            text-[#87978E]
          "
        >
          / {String(index + 1).padStart(2, '0')}
        </span>

      </div>

      {/* RESEARCH TYPE */}

      <div className="mt-7 flex items-center gap-3">

        <DocumentTextIcon
          aria-hidden="true"
          className="h-5 w-5 shrink-0 text-[#557D6C]"
        />

        <span className="text-[13px] font-medium text-[#557D6C]">
          {paper.studyType}
        </span>

      </div>

      {/* PAPER TITLE */}

      <h3
        className="
          mt-4 text-[22px] font-semibold
          leading-[1.6] tracking-tight
          text-[#0C3028]
          sm:text-[23px]
        "
      >
        {paper.title}
      </h3>

      <p
        lang="en"
        className="
          mt-3 break-words
          text-[13px] leading-[1.8]
          text-[#71867A]
        "
      >
        {paper.originalTitle}
      </p>

      {/* RESEARCH DESCRIPTION */}

      <p
        className="
          mt-5 flex-1 text-[15px]
          leading-[1.9] text-[#64736B]
        "
      >
        {paper.description}
      </p>

      {/* PUBLICATION INFORMATION */}

      <div
        className="
          mt-6 space-y-3 rounded-sm
          border border-[#E5EBE6]
          bg-[#F8FAF8] p-4 sm:p-5
        "
      >

        {/* Authors */}

        <div className="flex items-start gap-3">

          <span
            className="
              w-10 shrink-0 pt-0.5
              text-[12px] font-medium
              text-[#71867A]
            "
          >
            {card.authors}
          </span>

          <p
            className="
              min-w-0 break-words
              text-[13px] leading-[1.8]
              text-[#33443D]
            "
          >
            {paper.authors}
          </p>

        </div>

        {/* Journal */}

        <div className="flex items-start gap-3">

          <span
            className="
              w-10 shrink-0 pt-0.5
              text-[12px] font-medium
              text-[#71867A]
            "
          >
            {card.journal}
          </span>

          <p
            lang="en"
            className="
              min-w-0 break-words
              text-[13px] font-medium
              leading-[1.8] text-[#33443D]
            "
          >
            {paper.journal}
          </p>

        </div>

        {/* DOI */}

        <div className="flex items-start gap-3">

          <span
            className="
              w-10 shrink-0 pt-0.5
              text-[12px] font-medium
              text-[#71867A]
            "
          >
            DOI
          </span>

          <p
            className="
              min-w-0 break-all
              text-[12px] leading-[1.8]
              text-[#64736B]
            "
          >
            {paper.doi}
          </p>

        </div>

      </div>

      {/* CARD FOOTER */}

      <div
        className="
          mt-6 flex items-center
          justify-between gap-4
          border-t border-[#E1E8E3]
          pt-5
        "
      >

        <span className="text-sm font-semibold text-[#0C3028]">
          {card.readMore}
        </span>

        <ArrowUpRightIcon
          aria-hidden="true"
          className="
            h-[18px] w-[18px] shrink-0
            text-[#557D6C]
            transition-transform duration-200
            group-hover:-translate-y-0.5
            group-hover:translate-x-0.5
            motion-reduce:transition-none
          "
        />

      </div>

      {/* Entire Card Clickable */}

      <a
        href={paper.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${card.readMore}：${paper.title}（${card.newWindow}）`}
        className="
          absolute inset-0 z-10
          cursor-pointer rounded-md
          focus-visible:outline
          focus-visible:outline-2
          focus-visible:outline-offset-[-3px]
          focus-visible:outline-[#557D6C]
        "
      />

    </article>
  );
}

// ==================================================
// PAPERS PAGE
// ==================================================

export default function PapersPage() {
  if (!RESOURCE_AVAILABILITY.papers) {
    notFound();
  }

  if (!IS_CHINA) {
    return <TaiwanPapersPage />;
  }

  const {
    breadcrumb,
    hero,
    notice,
    library,
    explore,
  } = PAPERS_CONTENT;

  return (
    <div className="w-full bg-white font-sans text-[#33443D]">

      {/* ==================================================
          01. PAGE HEADER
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
                mt-4 text-sm font-medium
                tracking-[0.08em]
                text-[#557D6C] sm:text-base
              "
            >
              {hero.subtitle}
            </p>

            <p
              className="
                mt-7 max-w-3xl text-base
                leading-[1.95] text-[#64736B]
                sm:text-[18px]
              "
            >
              {hero.description}
            </p>

          </div>

          {/* Library Information */}

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">

            <div className="flex items-center gap-2.5">

              <DocumentTextIcon
                aria-hidden="true"
                className="h-5 w-5 text-[#557D6C]"
              />

              <span className="text-sm font-medium text-[#0C3028]">
                {PAPERS.length} {hero.countLabel}
              </span>

            </div>

          </div>

        </div>

      </section>

      {/* ==================================================
          02. EDUCATIONAL NOTICE
      ================================================== */}

      <section className="bg-white">

        <div className={`${CONTAINER} pt-10 sm:pt-14`}>

          <div
            className="
              flex items-start gap-4
              rounded-md border border-[#E1E8E3]
              bg-[#F8FAF8] p-5
              sm:gap-5 sm:p-7
            "
          >

            <InformationCircleIcon
              aria-hidden="true"
              className="
                mt-0.5 h-6 w-6 shrink-0
                text-[#557D6C]
              "
            />

            <div className="min-w-0">

              <h2 className="text-base font-semibold text-[#0C3028]">
                {notice.title}
              </h2>

              <div
                className="
                  mt-3 space-y-3 text-[14px]
                  leading-[1.95] text-[#64736B]
                  sm:text-[15px]
                "
              >

                {notice.paragraphs.map((paragraph, index) => (
                  <p key={index}>
                    {paragraph}
                  </p>
                ))}

              </div>

              <Link
                href="/disclaimer"
                className="
                  group mt-5 inline-flex items-center
                  gap-2 text-[13px] font-medium
                  text-[#557D6C]
                  transition-colors hover:text-[#0C3028]
                "
              >

                {notice.disclaimerButton}

                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0"
                />

              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* ==================================================
          03. RESEARCH LIBRARY
      ================================================== */}

      <section
        id="research-library"
        className="scroll-mt-28 bg-white py-14 sm:py-20 lg:py-24"
      >

        <div className={CONTAINER}>

          {/* Section Heading */}

          <div
            className="
              flex flex-col justify-between
              gap-5 border-b border-[#DCE5DF]
              pb-7 sm:flex-row sm:items-end
            "
          >

            <div className="max-w-3xl">

              <div className="flex items-center gap-3">

                <span
                  aria-hidden="true"
                  className="h-px w-7 shrink-0 bg-[#557D6C]"
                />

                <p
                  className="
                    text-[11px] font-semibold
                    uppercase tracking-[0.2em]
                    text-[#557D6C] sm:text-xs
                  "
                >
                  {library.eyebrow}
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
                {library.title}
              </h2>

              <p
                className="
                  mt-5 text-base leading-[1.95]
                  text-[#64736B] sm:text-[17px]
                "
              >
                {library.description}
              </p>

            </div>

            {/* Paper Count */}

            <div className="shrink-0">

              <span
                className="
                  inline-flex items-center gap-2
                  rounded-sm border border-[#DCE5DF]
                  bg-[#F8FAF8] px-3 py-2
                  text-[13px] font-medium
                  text-[#557D6C]
                "
              >

                <DocumentTextIcon
                  aria-hidden="true"
                  className="h-4 w-4"
                />

                {PAPERS.length} {library.countLabel}

              </span>

            </div>

          </div>

          {/* Research Grid */}

          <div
            className="
              mt-10 grid grid-cols-1
              items-stretch gap-6
              lg:mt-12 lg:grid-cols-2
              lg:gap-8
            "
          >

            {PAPERS.map((paper, index) => (
              <PaperCard
                key={paper.doi}
                paper={paper}
                index={index}
              />
            ))}

          </div>

          {/* Research Note */}

          <p
            className="
              mt-8 text-[13px] leading-[1.9]
              text-[#64736B]
            "
          >
            {library.note}
          </p>

        </div>

      </section>

      {/* ==================================================
          04. EXPLORE MORE RESOURCES
      ================================================== */}

      <section className="border-t border-[#E1E8E3] bg-[#F1F5F2]">

        <div className={`${CONTAINER} py-14 sm:py-16 lg:py-20`}>

          <div
            className="
              flex flex-col items-start
              justify-between gap-8
              lg:flex-row lg:items-center
            "
          >

            <div className="max-w-2xl">

              <div className="flex items-center gap-3">

                <span
                  aria-hidden="true"
                  className="h-px w-7 shrink-0 bg-[#557D6C]"
                />

                <p
                  className="
                    text-[11px] font-semibold
                    uppercase tracking-[0.2em]
                    text-[#557D6C]
                  "
                >
                  {explore.eyebrow}
                </p>

              </div>

              <h2
                className="
                  mt-5 text-[28px] font-semibold
                  leading-[1.4] tracking-tight
                  text-[#0C3028] sm:text-[34px]
                "
              >
                {explore.title}
              </h2>

              <p
                className="
                  mt-4 text-[15px] leading-[1.95]
                  text-[#64736B] sm:text-base
                "
              >
                {explore.description}
              </p>

            </div>

            <div className="flex flex-wrap gap-3 lg:shrink-0">

              {RESOURCE_AVAILABILITY.videos && (
                <Link
                  href="/resources/videos"
                  className="
                    group inline-flex items-center
                    justify-center gap-5
                    whitespace-nowrap rounded-sm
                    bg-[#0C3028] px-6 py-3.5
                    text-[15px] font-semibold
                    text-white transition-colors
                    hover:bg-[#245344]
                  "
                >

                  {explore.videosButton}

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

                </Link>
              )}

              <Link
                href="/customer-service"
                className="
                  inline-flex items-center
                  justify-center gap-5
                  whitespace-nowrap rounded-sm
                  border border-[#0C3028]
                  px-6 py-3.5 text-[15px]
                  font-medium text-[#0C3028]
                  transition-colors duration-200
                  hover:bg-[#DCE8E1]
                "
              >
                {explore.serviceButton}
              </Link>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}