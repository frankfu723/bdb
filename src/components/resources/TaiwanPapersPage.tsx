'use client';

import { useState } from 'react';

import {
  ArrowUpRightIcon,
} from '@heroicons/react/24/outline';

import {
  PAPERS,
  PAPERS_CONTENT,
} from '@/data/regional/resources/papers';

import ResourceHeader, {
  ResourceNotice,
  RESOURCE_CONTAINER,
} from './ResourceHeader';

const categories = Array.from(
  new Set(PAPERS.map((paper) => paper.category)),
);

export default function TaiwanPapersPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');

  const { hero, notice, library } = PAPERS_CONTENT;

  const results = PAPERS
    .filter((paper) => {
      if (category && category !== paper.category) {
        return false;
      }

      return [
        paper.title,
        paper.originalTitle,
        paper.authors,
        paper.journal,
        paper.category,
        paper.doi,
        paper.description,
        String(paper.year),
      ]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase());
    })
    .sort((a, b) => b.year - a.year);

  return (
    <div className="w-full bg-white font-sans">

      <ResourceHeader
        current="papers"
        title={hero.title}
        description={hero.description}
      />

      <section className={`${RESOURCE_CONTAINER} py-8 sm:py-12`}>

        <ResourceNotice title={notice.title}>
          {notice.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </ResourceNotice>

        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_220px]">

          <input
            type="search"
            value={query}
            aria-label="搜尋文獻"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜尋研究主題、期刊、作者或 DOI"
            className="
              w-full rounded-lg border border-[#DCE5DF]
              px-4 py-3.5 text-sm outline-none
              focus:border-[#557D6C]
            "
          />

          <select
            value={category}
            aria-label="研究分類"
            onChange={(event) => setCategory(event.target.value)}
            className="
              rounded-lg border border-[#DCE5DF] bg-white
              px-4 py-3.5 text-sm text-[#0C3028]
            "
          >
            <option value="">全部研究分類</option>

            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

        </div>

        <p aria-live="polite" className="mt-5 text-sm text-[#64736B]">
          共 {results.length} 篇文獻
        </p>

        <div className="mt-4 divide-y divide-[#DCE5DF] border-y border-[#DCE5DF]">

          {results.map((paper) => (
            <article
              key={paper.doi}
              className="
                grid grid-cols-1 gap-4 py-7
                sm:grid-cols-[85px_minmax(0,1fr)]
                sm:gap-6 sm:py-8
              "
            >

              <p className="
                text-2xl font-semibold tabular-nums
                tracking-tight text-[#557D6C] sm:text-3xl
              ">
                {paper.year}
              </p>

              <div className="min-w-0">

                <p className="text-xs font-medium text-[#557D6C]">
                  {paper.category} · {paper.studyType}
                </p>

                <h2 className="
                  mt-3 text-xl font-semibold
                  leading-relaxed text-[#0C3028]
                ">
                  {paper.title}
                </h2>

                <p lang="en" className="
                  mt-2 break-words text-sm
                  leading-7 text-[#64736B]
                ">
                  {paper.originalTitle}
                </p>

                <p className="mt-3 text-sm leading-7 text-[#33443D]">
                  {paper.description}
                </p>

                <div className="
                  mt-4 space-y-1 text-xs
                  leading-6 text-[#64736B]
                ">
                  <p>作者：{paper.authors}</p>
                  <p>期刊：{paper.journal}</p>
                  <p className="break-all">DOI：{paper.doi}</p>
                </div>

                <a
                  href={paper.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    mt-4 inline-flex items-center gap-2
                    text-sm font-semibold text-[#0C3028]
                    hover:text-[#557D6C]
                  "
                >
                  閱讀原始文獻

                  <ArrowUpRightIcon
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                </a>

              </div>

            </article>
          ))}

          {results.length === 0 && (
            <p className="py-12 text-center text-sm text-[#64736B]">
              查無符合條件的文獻。
            </p>
          )}

        </div>

        <p className="mt-6 text-xs leading-6 text-[#64736B]">
          {library.note}
        </p>

      </section>

    </div>
  );
}
