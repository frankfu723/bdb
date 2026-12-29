'use client';

import { useId, useState } from 'react';

import {
  MagnifyingGlassIcon,
  PlusIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

import {
  FAQ_CONTENT,
  FAQ_CATEGORIES,
} from '@/data/regional/faq';

export default function TaiwanCustomerServiceFAQ() {
  const instanceId = useId();

  const [activeCategory, setActiveCategory] = useState(
    FAQ_CATEGORIES[0]?.id ?? '',
  );

  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);

  const isSearching = tokens.length > 0;

  const visibleCategories = isSearching
    ? FAQ_CATEGORIES
    : FAQ_CATEGORIES.filter(
        (category) => category.id === activeCategory,
      );

  const results = visibleCategories
    .flatMap((category) =>
      category.items.map((item, index) => ({
        ...item,
        categoryTitle: category.title,
        id: `${category.id}-${index}`,
      })),
    )
    .filter((item) => {
      const text = `
        ${item.question}
        ${item.answer}
        ${item.categoryTitle}
      `.toLowerCase();

      return tokens.every((token) => text.includes(token));
    });

  function changeCategory(id: string) {
    setActiveCategory(id);
    setQuery('');
    setOpenId(null);
  }

  function changeQuery(value: string) {
    setQuery(value);
    setOpenId(null);
  }

  return (
    <div>

      {/* SEARCH */}

      <div className="relative">

        <MagnifyingGlassIcon
          aria-hidden="true"
          className="
            pointer-events-none absolute left-4 top-1/2
            h-5 w-5 -translate-y-1/2 text-[#557D6C]
          "
        />

        <label htmlFor={`${instanceId}-search`} className="sr-only">
          搜尋常見問題
        </label>

        <input
          id={`${instanceId}-search`}
          type="search"
          value={query}
          onChange={(event) => changeQuery(event.target.value)}
          placeholder="搜尋問題，例如：晶片、安裝、1V1"
          className="
            w-full rounded-lg border border-[#DCE5DF]
            bg-white py-4 pl-12 pr-12
            text-sm text-[#0C3028] placeholder:text-gray-400
            outline-none transition-colors
            focus:border-[#557D6C] focus:ring-1
            focus:ring-[#557D6C]
            [&::-webkit-search-cancel-button]:hidden
          "
        />

        {query && (
          <button
            type="button"
            aria-label="清除搜尋"
            onClick={() => changeQuery('')}
            className="
              absolute right-3 top-1/2
              flex h-8 w-8 -translate-y-1/2
              items-center justify-center
              rounded-md text-[#64736B]
              hover:bg-[#F1F5F2]
            "
          >
            <XMarkIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

      </div>

      <div className="
        mt-6 grid grid-cols-1 items-start gap-5
        lg:grid-cols-[240px_minmax(0,1fr)]
        lg:gap-8
      ">

        {/* PRODUCT CATEGORY NAVIGATION */}

        <div
          role="group"
          aria-label={FAQ_CONTENT.categoryLabel}
          className="
            grid grid-cols-2 gap-2
            lg:grid-cols-1 lg:gap-2
          "
        >

          {FAQ_CATEGORIES.map((category) => {
            const isActive =
              !isSearching && activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => changeCategory(category.id)}
                className={`
                  flex min-w-0 items-center
                  justify-between gap-2 rounded-lg
                  border px-3 py-4 text-left
                  text-sm font-medium leading-6
                  transition-colors sm:px-4
                  ${
                    isActive
                      ? 'border-[#8CA99A] bg-[#E5EEE9] text-[#0C3028]'
                      : 'border-[#DCE5DF] bg-white text-[#64736B] hover:bg-[#F5F7F5]'
                  }
                `}
              >
                <span>{category.title}</span>

                <span className="shrink-0 text-xs tabular-nums">
                  {category.items.length}
                </span>
              </button>
            );
          })}

        </div>

        {/* QUESTIONS */}

        <div className="min-w-0 overflow-hidden rounded-xl border border-[#DCE5DF] bg-white">

          <div className="
            flex items-center justify-between gap-3
            border-b border-[#DCE5DF]
            bg-[#F5F7F5] px-5 py-4
            sm:px-7
          ">

            <h3 className="font-semibold text-[#0C3028]">
              {isSearching
                ? '搜尋結果'
                : visibleCategories[0]?.title}
            </h3>

            <span
              aria-live="polite"
              className="text-xs text-[#64736B]"
            >
              {results.length} 個問題
            </span>

          </div>

          {results.length === 0 ? (
            <div className="px-6 py-12 text-center">

              <MagnifyingGlassIcon
                className="mx-auto h-7 w-7 text-[#557D6C]"
                aria-hidden="true"
              />

              <p className="mt-4 font-medium text-[#0C3028]">
                沒有找到相關問題
              </p>

              <p className="mt-2 text-sm text-[#64736B]">
                請嘗試其他關鍵字，或選擇產品分類。
              </p>

            </div>
          ) : (
            <div className="divide-y divide-[#E1E8E3]">

              {results.map((item) => {
                const isOpen = openId === item.id;

                const questionId =
                  `${instanceId}-${item.id}-question`;

                const answerId =
                  `${instanceId}-${item.id}-answer`;

                return (
                  <div key={item.id}>

                    <h4>
                      <button
                        id={questionId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() =>
                          setOpenId(isOpen ? null : item.id)
                        }
                        className="
                          group flex w-full items-center
                          justify-between gap-4 px-5 py-5
                          text-left transition-colors
                          hover:bg-[#F7F9F7] sm:px-7
                        "
                      >

                        <span className="min-w-0">

                          {isSearching && (
                            <span className="
                              mb-1 block text-xs font-normal
                              text-[#557D6C]
                            ">
                              {item.categoryTitle}
                            </span>
                          )}

                          <span className="
                            text-[15px] font-medium
                            leading-7 text-[#0C3028]
                          ">
                            {item.question}
                          </span>

                        </span>

                        <PlusIcon
                          aria-hidden="true"
                          className={`
                            h-4 w-4 shrink-0 text-[#557D6C]
                            transition-transform duration-200
                            motion-reduce:transition-none
                            ${isOpen ? 'rotate-45' : ''}
                          `}
                        />

                      </button>
                    </h4>

                    <div
                      id={answerId}
                      aria-labelledby={questionId}
                      hidden={!isOpen}
                      className="px-5 pb-5 sm:px-7 sm:pb-6"
                    >
                      <p className="
                        whitespace-pre-line text-sm
                        leading-7 text-[#64736B]
                      ">
                        {item.answer}
                      </p>
                    </div>

                  </div>
                );
              })}

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
